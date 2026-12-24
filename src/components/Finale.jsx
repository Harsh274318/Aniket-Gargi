import React from 'react';
import rosette from '../assets/img/rosette.webp';
import footer from '../assets/img/footer.webp';
import { C, DEV, nm } from '../config';
import { weddingDay } from '../lib/format';
export default function Finale() {
  return (
    <>
      <section className="sec fin">
        <div className="in">
          <div className="ros">
            <img src={rosette} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
          </div>
          <p className="kk rv">We await your gracious presence</p>
          <h2 className="fnm2 rv">{nm}</h2>
          <p className="fd rv">{weddingDay()}</p>
          <p className="ht rv">{C.hashtag}</p>
          {/* <div className="dev rv">
            <div className="orn">❖</div>
            <p className="eyebrow">Designed &amp; Developed by</p>
            <p className="dn">{DEV.name}</p>
            <p className="dr">{DEV.role}</p>
            <p className="dp">
              Want a digital invitation like this?{' '}
              <a href={'https://wa.me/' + DEV.whatsapp + '?text=' + encodeURIComponent(
                `Hi! I saw the wedding invitation of ${nm} (${window.location.origin}) and want one like it.`
              )} target="_blank" rel="noopener noreferrer">
                Message me on WhatsApp
              </a>
            </p>
            <p className="dc">
              <a href={'tel:' + DEV.phone.replace(/\s/g, '')}>☎ {DEV.phone}</a>
              <a href={'mailto:' + DEV.email}>✉  {DEV.email}</a>
            </p>
          </div> */}
        </div>
      </section>
     <footer>
  <div className="desert">
    {/* <DesertSand /> */}
    <img src={footer} alt="Painted Rajasthani desert scene" style={{ display: 'block', width: '100%', height: 'auto' }} />
  </div>
</footer>
    </>
  );
}
