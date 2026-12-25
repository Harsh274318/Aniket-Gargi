import { useEffect, useState } from 'react';
import { C } from '../config';
import { getWishes, sendWish } from '../lib/api';
import { suggestWish } from '../lib/wishSuggestions';

export default function Wishes() {
  const [wishes, setWishes] = useState([]); // guests' wishes from the database, newest first
  const [newId, setNewId] = useState(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    getWishes()
      .then((d) => alive && setWishes(d.items))
      .catch(() => { }); // if the server is unreachable we still show the sample wishes
    return () => {
      alive = false;
    };
  }, []);

  const suggest = () => setMessage((m) => suggestWish(m));

  const submit = async () => {
    const n = name.trim();
    const m = message.trim();
    if (!n || !m) return;
    setError('');
    setSending(true);
    try {
      const w = await sendWish({ name: n, message: m });
      setWishes((list) => [w, ...list]);
      setNewId(w.id);
      setName('');
      setMessage('');
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="sec" style={{ background: 'var(--bg)' }}>
      <div className="in">
        <p className="eyebrow rv">With love</p>
        <p className="h2 rv">Wishes Wall</p>
        <div className="fm" style={{ marginTop: '1.2rem' }}>
          <input placeholder="Your name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
          <textarea rows={3} placeholder="Leave a wish for the couple" maxLength={300} value={message} onChange={(e) => setMessage(e.target.value)} />
          <button className="btn" type="button" style={{ justifyContent: 'center', background: 'transparent', color: 'var(--red)', border: '1px solid var(--gold)' }} onClick={suggest}>
            ✨ Suggest a wish ✨
          </button>
          <button className="btn gl" type="button" style={{ justifyContent: 'center' }} disabled={sending} onClick={submit}>
            {sending ? 'Sending…' : 'Leave a Wish'}
          </button>
          <p className="wl-err" role="alert">{error}</p>
        </div>
        <div className="wl">
          {wishes.map((w) => (
            <div className={'wish' + (w.id === newId ? ' new' : '')} key={w.id}>
              <b>{w.name}</b>
              <p>{w.message}</p>
            </div>
          ))}
          {C.seedWishes.map((w) => (
            <div className="wish" key={w.n}>
              <b>{w.n}</b>
              <p>{w.m}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
