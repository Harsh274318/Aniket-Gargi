import React from 'react';
import { C, nm } from '../config';
import { weddingDay } from '../lib/format';

export default function Contact() {
  const wa = 'https://wa.me/' + C.whats.replace(/\D/g, '') + '?text=' + encodeURIComponent(`Hi! Regarding ${nm}'s wedding…`);
  const share =
    'https://wa.me/?text=' +
    encodeURIComponent(`You're invited to the wedding of ${nm} on ${weddingDay()}. ` + (window.location.protocol.startsWith('http') ? window.location.href : ''));

  return (
    <section className="sec contact">
      <div className="in">
        <p className="eyebrow rv">For any assistance</p>
        <p className="h2 rv">Contact Us</p>
        <div className="cb rv">
          <a className="btn" href={'tel:' + C.phone}>📞 Call</a>
          <a className="btn gl" target="_blank" rel="noopener noreferrer" href={wa}>WhatsApp</a>
          <a className="btn" target="_blank" rel="noopener noreferrer" style={{ background: 'linear-gradient(135deg,#1a7f4b,#0f5c36)' }} href={share}>Share Invite</a>
        </div>
      </div>
    </section>
  );
}
