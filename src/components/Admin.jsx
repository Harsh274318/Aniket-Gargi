import { Fragment, useEffect, useState } from 'react';
import { adminDeleteRsvp, adminDeleteWish, adminGetRsvps, adminLogin, getWishes } from '../lib/api';
import './admin.css';

const KEY = 'wedding-admin-token'; // short-lived login token, not the real key
const readKey = () => {
  try {
    return sessionStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
};

/** Private page at /admin: see who is coming and remove unwanted wishes. */
export default function Admin() {
  const [key, setKey] = useState(readKey);
  const [input, setInput] = useState('');
  const [data, setData] = useState(null);
  const [wishes, setWishes] = useState([]);
  const [error, setError] = useState('');

  const forget = () => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* storage blocked */
    }
    setData(null);
    setKey('');
  };

  /** token: a saved login token */
  const load = async (token) => {
    setError('');
    try {
      setData(await adminGetRsvps(token));
      setWishes((await getWishes()).items);
      setKey(token);
    } catch (e) {
      forget();
      setError(e.message);
    }
  };

  /** typed key -> token (the key is used once and thrown away) */
  const login = async (typedKey) => {
    setError('');
    try {
      const { token } = await adminLogin(typedKey);
      try {
        sessionStorage.setItem(KEY, token);
      } catch {
        /* storage blocked */
      }
      await load(token);
    } catch (e) {
      forget();
      setError(e.message);
    }
  };

  useEffect(() => {
    document.title = 'Admin · Aniket & Gargi';
    document.body.classList.remove('locked'); // the invitation's "locked" class would hide the page and block scrolling
    if (key) load(key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this wish?')) return;
    try {
      await adminDeleteWish(key, id);
      setWishes((w) => w.filter((x) => x.id !== id));
    } catch (e) {
      setError(e.message);
      if (/expired|log in/i.test(e.message)) forget();
    }
  };

  const removeRsvp = async (id) => {
    if (!window.confirm('Delete this RSVP?')) return;
    try {
      await adminDeleteRsvp(key, id);
      setData(await adminGetRsvps(key)); // reload so the totals update too
    } catch (e) {
      setError(e.message);
      if (/expired|log in/i.test(e.message)) forget();
    }
  };

  if (!data) {
    return (
      <div className="adm">
        <form
          className="adm-card adm-login"
          onSubmit={(e) => {
            e.preventDefault();
            login(input.trim());
            setInput('');
          }}
        >
          <h1>Admin</h1>
          <input type="password" placeholder="Admin key" value={input} onChange={(e) => setInput(e.target.value)} autoFocus />
          <button type="submit">View RSVPs</button>
          {error && <p className="adm-err">{error}</p>}
        </form>
      </div>
    );
  }

  const { summary, items } = data;
  return (
    <div className="adm">
      <div className="adm-top">
        <h1>RSVPs</h1>
        <button type="button" onClick={forget}>Logout</button>
      </div>
      <div className="adm-stats">
        <div><b>{summary.responses}</b><span>Responses</span></div>
        <div><b>{summary.attending}</b><span>Attending</span></div>
        <div><b>{summary.guests}</b><span>Total guests</span></div>
        <div><b>{summary.declined}</b><span>Declined</span></div>
      </div>
      {error && <p className="adm-err">{error}</p>}
      <div className="adm-card adm-scroll">
        <table>
          <thead>
            <tr><th>Name</th><th>Attending</th><th>Guests</th><th>When</th><th>button</th></tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <Fragment key={r._id}>
                <tr>
                  <td>{r.name}</td>
                  <td>{r.attending === 'yes' ? 'Yes' : 'No'}</td>
                  <td>{r.guests}</td>
                  <td >{new Date(r.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}</td>
                  <td colSpan="5"><button onClick={() => removeRsvp(r._id)}>Delete</button></td>
                </tr>
                {r.message && (
                  <tr>
                    <td>Message:-</td><td colSpan="5" style={{ fontStyle: 'italic', color: '#906423', paddingTop: 0 }}>{r.message}</td>
                  </tr>
                )}
              </Fragment>
            ))}
            {!items.length && (
              <tr><td colSpan="6" className="adm-empty">No responses yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <h1>Wishes</h1>
      <div className="adm-card">
        {wishes.map((w) => (
          <div className="adm-wish" key={w.id}>
            <div><b>{w.name}</b><p>{w.message}</p></div>
            <button onClick={() => remove(w.id)}>Delete</button>
          </div>
        ))}
        {!wishes.length && <p className="adm-empty">No wishes yet.</p>}
      </div>
    </div>
  );
}