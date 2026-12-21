import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import Admin from './components/Admin.jsx';

const isAdmin = window.location.pathname.replace(/\/+$/, '') === '/admin';
console.log(isAdmin)
createRoot(document.getElementById('root')).render(
  <React.StrictMode>{isAdmin ? <Admin /> : <App />}</React.StrictMode>
);
