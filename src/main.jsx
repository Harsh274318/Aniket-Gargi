import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import Admin from './components/Admin.jsx';
import Dev from './components/Dev.jsx';
import NotAllow from './components/NotAllow.jsx';
import { getStatus } from './lib/api';

const path = window.location.pathname.replace(/\/+$/, '');
const envBlocked = String(import.meta.env.VITE_AUTH ?? 'true').toLowerCase() === 'false';

/** Decides what to show: /dev is always reachable, everything else depends on the on/off switch. */
function Root() {
  const [on, setOn] = useState(null); // null = still checking
  useEffect(() => {
    if (path === '/dev') return;
    getStatus()
      .then((s) => setOn(s.enabled))
      .catch(() => setOn(false)); // server unreachable or no response: keep the site blocked
  }, []);

  if (path === '/dev') return <Dev />;
  if (envBlocked) return <NotAllow />;
  if (on === null) return null;
  if (!on) return <NotAllow />;
  return path === '/admin' ? <Admin /> : <App />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
