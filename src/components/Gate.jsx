import React from "react"
import gateBg from '../assets/img/gate-bg.webp';
import doorLeft from '../assets/img/gate-door-left.webp';
import doorRight from '../assets/img/gate-door-right.webp';
import { nm } from '../config';

const DUST = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 7) % 97,
  t: 7 + (i % 5) * 1.6,
  d: (i * 0.55).toFixed(2),
}));

/** phase: 'closed' | 'open' | 'gone' | 'hidden' */
export default function Gate({ phase, onOpen }) {
  if (phase === 'hidden') return null;
  const cls = phase === 'closed' ? '' : phase === 'open' ? 'open' : 'open gone';

  return (
    <div id="gate" className={cls}>
      <div className="stage">
        <img className="bg" src={gateBg} alt="Palace gate" />
        <div className="glow" />
        <img className="door dl" src={doorLeft} alt="" />
        <img className="door dr" src={doorRight} alt="" />
        <div className="hint">
          <span style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
            <span className="ring" />
            <span className="ring r2" />
            <span className="orb">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 14a8 8 0 0 1-8 8" />
                <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" />
                <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" />
                <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
              </svg>
            </span>
          </span>
          <span className="tap">TAP TO OPEN</span>
        </div>
        <div className="beam" />
      </div>
      <div className="gdust">
        {DUST.map((p, i) => (
          <i key={i} style={{ left: `${p.left}%`, '--t': `${p.t}s`, '--d': `${p.d}s` }} />
        ))}
      </div>
      <div className="vig" />
      <button id="openBtn" type="button" aria-label="Open the palace gates" onClick={onOpen} />
      <div className="cap">
        <p>THE WEDDING OF</p>
        <p>{nm}</p>
      </div>
    </div>
  );
}
