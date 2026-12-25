import { useState } from 'react';
import { devLogin, devSetStatus, getStatus } from '../lib/api';

const box = { minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#fdf3e3', fontFamily: 'system-ui,sans-serif', padding: 24 };
const card = { background: '#fff', border: '1px solid #e6c98a', borderRadius: 16, padding: 28, width: 'min(380px,100%)', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.08)' };
const inp = { width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 10, border: '1px solid #d9b873', fontSize: 16, marginBottom: 12 };
const btn = (bg) => ({ width: '200px', height: "200px", padding: '12px 14px', border: 0, borderRadius: "50%", background: bg, color: '#fff', fontSize: 16, fontWeight: 600, cursor: 'pointer' });
const btn2 = (bg) => ({ width: '100%', padding: '12px 14px', border: 0, borderRadius: 10, background: bg, color: '#fff', fontSize: 16, fontWeight: 600, cursor: 'pointer' });

/** Private page at /dev: password-protected on/off switch for the whole website. */
export default function Dev() {
  const [input, setInput] = useState('');
  const [key, setKey] = useState('');
  const [enabled, setEnabled] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const login = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token } = await devLogin(input.trim());
      const s = await getStatus();
      setEnabled(s.enabled);
      setKey(token); // short-lived token, kept in memory only
      setInput('');
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  const toggle = async () => {
    setBusy(true);
    setError('');
    try {
      const r = await devSetStatus(key, !enabled);
      setEnabled(r.enabled);
    } catch (err) {
      setError(err.message);
      if (/expired|log in/i.test(err.message)) setKey(''); // token ran out: ask for the key again
    }
    setBusy(false);
  };

  return (
    <div style={box}>
      <div style={card}>
        <h2 style={{ margin: '0 0 16px', color: '#7a1f2b' }}>Developer mode</h2>
        {!key ? (
          <form onSubmit={login}>
            <input style={inp} type="password" placeholder="Developer password" value={input} onChange={(e) => setInput(e.target.value)} autoFocus />
            <button style={btn2('#7a1f2b')} disabled={busy || !input.trim()}>{busy ? 'Checking…' : 'Unlock'}</button>
          </form>
        ) : (
          <>
            <p style={{ margin: '0 0 16px', fontSize: 18 }}>
              Website is <b style={{ color: enabled ? '#1a8f4c' : '#c0392b' }}>{enabled ? 'ON' : 'OFF'}</b>
            </p>
            <button style={btn(enabled ? '#c0392b' : '#1a8f4c')} onClick={toggle} disabled={busy}>
              {busy ? 'Please wait…' : enabled ? 'Turn OFF (show Not Allowed)' : 'Turn ON'}
            </button>
          </>
        )}
        {error && <p style={{ color: '#c0392b', margin: '14px 0 0' }}>{error}</p>}
      </div>
    </div>
  );
}
