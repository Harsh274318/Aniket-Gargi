import React from "react"
import { useEffect, useRef, useState } from 'react';
import rosette from '../assets/img/rosette.webp';
import { C } from '../config';
import { fmt } from '../lib/format';

/* ---------- scalloped-arch "Save the Date" plate (SVG) ---------- */
const yb = (x) => 76 - 22 * (1 - Math.pow((x - 300) / 236, 2));
const x0 = 64;
const SCALLOPS = 13;
const sw = 472 / SCALLOPS;
let scallopPath = '';
for (let i = 0; i < SCALLOPS; i++) {
  const xb = x0 + i * sw + sw;
  const r = ((sw / 2) * 1.03).toFixed(1);
  scallopPath += `A${r} ${r} 0 0 1 ${xb.toFixed(1)} ${yb(xb).toFixed(1)}`;
}
const TOP = `M40 232V112C40 98 54 92 64 ${yb(64).toFixed(1)}${scallopPath}C546 92 560 98 560 112V232`;
const T = (sx, sy) => `translate(300 150) scale(${sx} ${sy}) translate(-300 -150)`;
const DIAMONDS = [];
for (let y = 112; y <= 216; y += 14) DIAMONDS.push([14, y], [572, y]);
for (let x = 26; x <= 574; x += 14.3) DIAMONDS.push([x.toFixed(1), 244]);

function Plate() {
  return (
    <div className="arch plate rv pop" style={{ '--t': '#f36b1c', '--b': '#f8c21b', '--r': '#c98a00' }}>
      <svg viewBox="0 0 600 270" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <radialGradient id="sdr" cx="50%" cy="38%" r="75%">
            <stop offset="0" stopColor="#a3172f" />
            <stop offset="1" stopColor="#5c0816" />
          </radialGradient>
          <linearGradient id="sdg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1b8" />
            <stop offset=".5" stopColor="#c98a00" />
            <stop offset="1" stopColor="#f3d489" />
          </linearGradient>
          <path id="sdd" d="M0 -4 3 0 0 4 -3 0Z" fill="#e4e8ee" stroke="#b9a46a" strokeWidth=".7" />
        </defs>
        <rect x="8" y="8" width="584" height="254" rx="3" fill="none" stroke="#fff" strokeWidth="1.5" />
        <path d="M40 40Q150 20 285 27M560 40Q450 20 315 27" fill="none" stroke="#fff" strokeWidth="1.4" strokeDasharray="1.5 4" strokeLinecap="round" />
        <circle cx="300" cy="23" r="3.2" fill="#fff" stroke="#fff" strokeWidth="1" />
        <path d={TOP} transform={T(1.045, 1.075)} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="0 6" strokeLinecap="round" />
        <path d={TOP + 'Z'} fill="url(#sdr)" stroke="url(#sdg)" strokeWidth="5" strokeLinejoin="round" />
        <path d={TOP + 'Z'} transform={T(0.985, 0.985)} fill="none" stroke="#f6d27a" strokeWidth="1.2" opacity=".8" />
        <path d={TOP + 'Z'} fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="10" style={{ filter: 'blur(7px)', clipPath: 'inset(0)' }} opacity="0" />
        {DIAMONDS.map(([x, y], i) => (
          <use key={i} href="#sdd" x={x} y={y} />
        ))}
      </svg>
      <div className="op">
        <p>Save the Date</p>
      </div>
    </div>
  );
}

/* ---------- live countdown ---------- */
const COLORS = [
  { '--t': '#f36b1c', '--b': '#f8c21b', '--r': '#c98a00' },
  { '--t': '#2f6fd6', '--b': '#f8c21b', '--r': '#c98a00' },
  { '--t': '#e0287d', '--b': '#2bb24c', '--r': '#17803a' },
  { '--t': '#ff8a1e', '--b': '#d81b60', '--r': '#9c0f45' },
];
const LABELS = ['Days', 'Hours', 'Minutes', 'Seconds'];

const remaining = () => {
  const s = Math.max(0, Math.floor((new Date(C.date) - Date.now()) / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0'));
};

function Countdown() {
  const [vals, setVals] = useState(remaining);
  const ticked = useRef(false);
  useEffect(() => {
    const id = setInterval(() => {
      ticked.current = true;
      setVals(remaining());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="cd rv pop" id="cd">
      {vals.map((v, i) => (
        <div className="arch" style={COLORS[i]} key={LABELS[i]}>
          <div className="op">
            {/* changing the key remounts <b>, which replays the "flip" animation */}
            <b key={v} className={ticked.current ? 'flip' : undefined}>{v}</b>
          </div>
          <small>{LABELS[i]}</small>
        </div>
      ))}
    </div>
  );
}

export default function SaveTheDate() {
  return (
    <section className="sec std">
      <div className="in">
        <Plate />
        <div className="ros">
          <img src={rosette} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
        </div>
        <p className="h2 rv" style={{ '--d': '.1s' }}>Together with their families</p>
        <p className="hon rv" style={{ '--d': '.2s' }}>
          request the honour of your presence to celebrate the union of two souls and the joining of two families.
        </p>
        <div className="dt rv pop" style={{ '--d': '.3s' }}>
          <span>{fmt(C.date, { month: 'long' }).toUpperCase()}</span>
          <b>{fmt(C.date, { day: 'numeric' })}</b>
          <span>{fmt(C.date, { year: 'numeric' })}</span>
        </div>
        <p className="eyebrow rv" style={{ '--d': '.4s' }}>
          {fmt(C.date, { weekday: 'long' })} · {fmt(C.date, { hour: 'numeric', minute: '2-digit', hour12: true })}
        </p>
        <div className="orn rv">❖</div>
        <p className="eyebrow rv">Counting the moments</p>
        <Countdown />
      </div>
    </section>
  );
}
