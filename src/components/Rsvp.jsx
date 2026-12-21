import React from "react"
import { useRef, useState } from 'react';
import { C, nm } from '../config';
import { fmt } from '../lib/format';
import { sendRsvp } from '../lib/api';

export default function Rsvp({ onAccepted }) {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState('yes');
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [error, setError] = useState('');
  const nameInput = useRef(null);

  const submit = async () => {
    if (!name.trim()) {
      nameInput.current.focus();
      return;
    }
    setError('');
    setStatus('sending');
    try {
      await sendRsvp({ name: name.trim(), attending, guests: attending === 'yes' ? guests : 0, message: message.trim() });
      setStatus('done');
      if (attending === 'yes') onAccepted?.();
    } catch (e) {
      setError(e.message);
      setStatus('idle');
    }
  };

  const done = status === 'done';

  return (
    <section className="sec rsvp">
      <div className="in">
        <p className="eyebrow rv">Kindly respond</p>
        <p className="h2 rv">Will you join us?</p>

        <div className="fm card rv pop" id="fm" style={{ padding: '1.8rem 1.4rem', display: done ? 'none' : undefined }}>
          <div className="seal">{C.groom[0]} &amp; {C.bride[0]}</div>
          <div>
            <label>Full name</label>
            <input ref={nameInput} placeholder="Your name" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label>Will you attend?</label>
            <div className="seg" style={{ marginTop: '.4rem' }}>
              <label>
                <input type="radio" name="a" value="yes" checked={attending === 'yes'} onChange={() => setAttending('yes')} />
                Joyfully accept<small>We will be there</small>
              </label>
              <label>
                <input type="radio" name="a" value="no" checked={attending === 'no'} onChange={() => setAttending('no')} />
                Regretfully decline<small>With you in spirit</small>
              </label>
            </div>
          </div>
          <div style={{ display: attending === 'no' ? 'none' : undefined }}>
            <label>
              Number of guests <span style={{ textTransform: 'none', letterSpacing: 0 }}>(including you)</span>
            </label>
            <div className="stp" style={{ marginTop: '.4rem' }}>
              <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</button>
              <b>{guests}</b>
              <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(10, g + 1))}>+</button>
            </div>
          </div>
          <div>
            <label>Blessings for the couple</label>
            <textarea rows={3} placeholder="Write your wishes…" maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>
          <p className="fm-err" role="alert">{error}</p>
          <button className="btn" type="button" style={{ justifyContent: 'center' }} disabled={status === 'sending'} onClick={submit}>
            {status === 'sending' ? 'SENDING…' : 'SEND RSVP'}
          </button>
        </div>

        <div className={'thanks card' + (done ? ' on' : '')} id="th">
          <h3>Dhanyavaad!</h3>
          <p>
            {attending === 'yes'
              ? `Your response has been received with joy. We look forward to celebrating with you on ${fmt(C.date, { day: 'numeric', month: 'long' })}.`
              : 'You will be missed, and remembered in our prayers.'}
          </p>
        </div>
      </div>
    </section>
  );
}
