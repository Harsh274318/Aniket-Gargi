import React from "react"
import { useEffect, useRef } from 'react';
import ganesh from '../assets/img/ganesh.webp';
import palace from '../assets/img/palace.webp';
import { C } from '../config';

export default function Hero() {
  const hero = useRef(null);
  const sky = useRef(null);
  const palaceWrap = useRef(null);

  /* parallax: the palace and the sky move at different speeds while scrolling through the hero */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < hero.current.offsetHeight * 1.2) {
        palaceWrap.current.style.transform = `translateY(${y * 0.12}px)`;
        sky.current.style.translate = `0 ${y * 0.25}px`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="sec hero" id="hero" ref={hero}>
      <div className="sky rgw-sky" ref={sky} />
      <div className="htop">
        <div className="ganesh" style={{ animation: 'gin 1s ease .3s both' }}>
          <img src={ganesh} alt="" style={{ width: 46, display: 'block', margin: '0 auto' }} />
        </div>
        <p className="inv rv" id="inv">Shree Ganeshay Namah</p>
        <h1 className="hn" style={{ animation: 'up 1.2s var(--ease) both' }}>{C.groom}</h1>
        <p className="amp" style={{ animation: 'pop .9s ease .8s both' }}>&amp;</p>
        <h1 className="hn" style={{ animation: 'up 1.2s var(--ease) .4s both' }}>{C.bride}</h1>
      </div>
      <div className="palace-wrap" ref={palaceWrap}>
        <div className="palace">
          <div className="sunglow" />
          <img alt="Grand Rajasthani palace gate" src={palace} />
          <div className="sheenmask" style={{ WebkitMaskImage: `url("${palace}")`, maskImage: `url("${palace}")` }}>
            <i />
          </div>
        </div>
      </div>
      <div className="scrollhint">SCROLL</div>
    </section>
  );
}
