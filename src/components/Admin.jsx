import React from 'react';
import { useEffect, useState } from 'react';
import { adminDeleteWish, adminGetRsvps, getWishes } from '../lib/api';
import './admin.css';

const KEY = 'wedding-admin-key';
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
  const load = async (k) => {
    setError('');
    try {
      setData(await adminGetRsvps(k));
      setWishes((await getWishes()).items);
      try {
        sessionStorage.setItem(KEY, k);
      } catch {
        /* storage blocked */
      }
      setKey(k);
    } catch (e) {
      setData(null);
      setKey('');
      
      setError(e.message);
    }
  };

  useEffect(() => {
    document.title = 'Admin · Aniket & Gargi';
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
    }
  };

  if (!data) {
    return (
      <div className="adm">
        <form
          className="adm-card adm-login"
          onSubmit={(e) => {
            e.preventDefault();
            load(input.trim());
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
      <h1>RSVPs</h1>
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
            <tr><th>Name</th><th>Attending</th><th>Guests</th><th>Message</th><th>When</th></tr>
          </thead>
          <tbody>
            {items.map((r) => (
              <tr key={r._id}>
                <td>{r.name}</td>
                <td>{r.attending === 'yes' ? 'Yes' : 'No'}</td>
                <td>{r.guests}</td>
                <td>{r.message}</td>
                <td>{new Date(r.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}</td>
              </tr>
            ))}
            {!items.length && (
              <tr><td colSpan="5" className="adm-empty">No responses yet.</td></tr>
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
