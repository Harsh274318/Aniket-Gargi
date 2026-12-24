import { DEV } from "../config";
export default function NotAllow() {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#fdf3e3', color: '#7a1f2b', fontFamily: 'system-ui,sans-serif', textAlign: 'center', padding: 24 }}>
      <div>
        <h1 style={{ margin: '12px 0 8px' }}>Website unavailable</h1>
        <p style={{ margin: 0, color: '#8a6d3b' }}>
          This website is currently not available. Please contact the site devloper.
        </p>
        <p ><a style={{ margin: 0, color: '#8a6d3b' }} href={'https://wa.me/' + DEV.whatsapp + '?text=' + encodeURIComponent(
          `Hi! I opened the Aniket & Gargi wedding invitation website, but it shows "Website unavailable" and I can't see the invitation. Please look into it..`
        )} target="_blank" rel="noopener noreferrer">
          Message me on WhatsApp
        </a></p>
      </div>
    </div>
  );
}
