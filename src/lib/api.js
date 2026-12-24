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

/* admin */
const adminHeaders = (key) => ({ 'x-admin-key': key });
export const adminGetRsvps = (key) => request('/rsvps', { headers: adminHeaders(key) });
export const adminDeleteWish = (key, id) => request('/wishes/' + id, { method: 'DELETE', headers: adminHeaders(key) });

/* developer switch */
export const getStatus = () => request('/status');
export const devSetStatus = (key, enabled) => request('/status', { method: 'PUT', headers: adminHeaders(key), body: JSON.stringify({ enabled }) });
