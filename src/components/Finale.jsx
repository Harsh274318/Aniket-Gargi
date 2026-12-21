import React from 'react'; 
import rosette from '../assets/img/rosette.webp';
import footer from '../assets/img/footer.webp';
import { C, nm } from '../config';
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
        </div>
      </section>
      <footer>
        <img src={footer} alt="Painted Rajasthani desert scene" style={{ display: 'block', width: '100%', height: 'auto' }} />
      </footer>
    </>
  );
}
