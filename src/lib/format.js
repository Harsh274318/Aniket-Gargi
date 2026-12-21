import { C, nm } from '../config';

/** All dates are shown in Indian Standard Time, whatever the guest's timezone is. */
const IST = (o) => ({ timeZone: 'Asia/Kolkata', ...o });
export const fmt = (d, o) => new Date(d).toLocaleString('en-IN', IST(o));

export const weddingDay = () => fmt(C.date, { day: 'numeric', month: 'long', year: 'numeric' });
export const weddingTime = () => fmt(C.date, { hour: 'numeric', minute: '2-digit', hour12: true });

const z = (x) => new Date(x).toISOString().replace(/[-:]|\.\d{3}/g, '');
/** "Add to calendar" link (3 hour slot) */
export const calendarLink = (e) =>
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
  encodeURIComponent(`${e.n} · ${nm}`) +
  '&dates=' + z(e.d) + '/' + z(+new Date(e.d) + 108e5) +
  '&location=' + encodeURIComponent(e.loc);
