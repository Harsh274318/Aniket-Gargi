import React from 'react';
import Arch from './Arch';
import { C } from '../config';

function About({ text, ig }) {
  if (!text && !ig) return <p className="ab" />;
  return (
    <p className="ab">
      {text}
      {ig && (
        <a href={'https://instagram.com/' + ig} target="_blank" rel="noopener noreferrer">@{ig}</a>
      )}
    </p>
  );
}

export default function Couple() {
  return (
    <section className="sec couple">
      <div className="in">
        <p className="eyebrow rv">With the blessings of our elders</p>
        <p className="h2 rv">The Royal Couple</p>
        <div className="cg">
          <div className="rv l">
            <Arch k={0}>
              <img src={C.groomPhoto} alt="" style={{ objectPosition: '50% 30%' }} />
            </Arch>
            <p className="eyebrow">The Groom</p>
            <p className="pn">{C.groomFull}</p>
            <p className="pl">Son of {C.groomParents}</p>
            <About text={C.groomAbout} ig={C.groomIG} />
          </div>
          <div className="rv r">
            <Arch k={2}>
              <img src={C.bridePhoto} alt="" style={{ objectPosition: '72% 30%' }} />
            </Arch>
            <p className="eyebrow">The Bride</p>
            <p className="pn">{C.brideFull}</p>
            <p className="pl">Daughter of {C.brideParents}</p>
            <About text={C.brideAbout} ig={C.brideIG} />
          </div>
        </div>
        <p className="qt rv">“{C.quote}”</p>
        <p className="ht rv">{C.hashtag}</p>
        <div className="orn rv" style={{ marginTop: '2.5rem' }}>❖</div>
        <p className="eyebrow rv">With love and blessings</p>
        <p className="h2 rv" style={{ fontSize: 'clamp(2rem,6vw,2.8rem)' }}>Our Family</p>
        <div className="fams">
          <div className="card rv pop">
            <h3>The Groom's Family</h3>
            <div className="fg">
              {C.groomFamily.map((p, i) => (
                <div className="rv pop" style={{ '--d': `${i * 0.15}s` }} key={p.name}>
                  <Arch k={i}>
                    <img src={p.photo} alt={p.name} />
                  </Arch>
                  <span className="rib">{p.role}</span>
                  <span className="fnm">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card rv pop" style={{ '--d': '.15s' }}>
            <h3>The Bride's Family</h3>
            <div className="fg">
              {C.brideFamily.map((p, i) => (
                <div className="rv pop" style={{ '--d': `${i * 0.15}s` }} key={p.name}>
                  <Arch k={i + 2}>
                    <img src={p.photo} alt={p.name} />
                  </Arch>
                  <span className="rib">{p.role}</span>
                  <span className="fnm">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
