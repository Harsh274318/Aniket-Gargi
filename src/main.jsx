import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import Admin from './components/Admin.jsx';
import NotAllow from './components/NotAllow.jsx';
const allowed = String(import.meta.env.VITE_AUTH ?? 'true').toLowerCase() !== 'false';
const isAdmin = window.location.pathname.replace(/\/+$/, '') === '/admin';

// console.log(isAdmin)
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {!allowed ? <NotAllow /> : isAdmin ? <Admin /> : <App />}
  </React.StrictMode>
);
