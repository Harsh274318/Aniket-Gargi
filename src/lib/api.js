/* In dev, Vite proxies /api to the Express server. Set VITE_API_URL only if the API lives on another domain. */
const BASE = (import.meta.env.VITE_API_URL || '') + '/api';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(BASE + path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    });
  } catch {
    throw new Error('Could not reach the server. Please check your internet and try again.');
  }
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok) throw new Error(data?.error || 'Something went wrong. Please try again.');
  return data;
}

export const sendRsvp = (body) => request('/rsvps', { method: 'POST', body: JSON.stringify(body) });
export const getWishes = () => request('/wishes');
export const sendWish = (body) => request('/wishes', { method: 'POST', body: JSON.stringify(body) });

/* admin: log in with the key once, then use the short-lived token (the key itself is never stored) */
const bearer = (token) => ({ Authorization: 'Bearer ' + token });
export const adminLogin = (key) => request('/auth/admin/login', { method: 'POST', body: JSON.stringify({ key }) });
export const adminGetRsvps = (token) => request('/rsvps', { headers: bearer(token) });
export const adminDeleteWish = (token, id) => request('/wishes/' + id, { method: 'DELETE', headers: bearer(token) });
export const adminDeleteRsvp = (token, id) => request('/rsvps/' + id, { method: 'DELETE', headers: bearer(token) });

/* developer switch (separate DEV_KEY, separate token) */
export const getStatus = () => request('/status');
export const devLogin = (key) => request('/auth/dev/login', { method: 'POST', body: JSON.stringify({ key }) });
export const devSetStatus = (token, enabled) => request('/status', { method: 'PUT', headers: bearer(token), body: JSON.stringify({ enabled }) });
