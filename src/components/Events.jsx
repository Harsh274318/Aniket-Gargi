import React from 'react';
import { useEffect, useRef } from 'react';
import mandala from '../assets/img/mandala.webp';
import car from '../assets/img/car.webp';
import { C } from '../config';
import { fmt, calendarLink } from '../lib/format';

export default function Events() {
  const track = useRef(null);
  const line = useRef(null);
  const carRef = useRef(null);

  /* the little car drives down the timeline as you scroll */
  useEffect(() => {
    const update = () => {
      const t = track.current;
      const r = t.getBoundingClientRect();
      const q = Math.max(0, Math.min(1, (window.innerHeight * 0.55 - r.top) / Math.max(1, r.height)));
      line.current.style.transform = `scaleY(${q})`;
      carRef.current.style.top = q * Math.max(0, t.offsetHeight - 30) + 'px';
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const days = new Set(C.events.map((e) => fmt(e.d, { day: 'numeric', month: 'numeric', year: 'numeric' }))).size;

  return (
    <section className="sec events">
      <div className="mandala">
        <img src={mandala} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
      </div>
      <div className="in">
        <p className="eyebrow rv">3 days of celebration</p>
        <p className="h2 rv">The Royal Festivities</p>
        <div className="etl" ref={track}>
          <div className="eln"><i ref={line} /></div>
          <div id="ecar" ref={carRef}>
            <img src={car} alt="" style={{ width: '4.2rem', display: 'block' }} />
          </div>
          {C.events.map((e, i) => {
            const left = i % 2 === 0;
            const dt = fmt(e.d, { weekday: 'short', day: 'numeric', month: 'short' });
            const tm = fmt(e.d, { hour: 'numeric', minute: '2-digit', hour12: true });
            return (
              <div className={'ei ' + (left ? 'L' : 'R')} key={e.n}>
                <b className="dot" />
                <div className={'sc1 rv ' + (left ? 'l' : 'r')}>
                  <div className="scr">
                    <div className="rl" />
                    <div className="bd">
                      <div>
                        <div className="bi">
                          <p className="en">EVENT {i + 1}</p>
                          <span className="ic">
                            {e.img ? <img src={e.img} alt="" style={{ width: '3.6rem', height: '2.6rem', objectFit: 'contain', display: 'block' }} /> : e.i || '🪔'}
                          </span>
                          <h3>{e.n}</h3>
                          {e.note && <p className="enote">{e.note}</p>}
                          <div className="orn">❖</div>
                          {e.n=="Wedding"?<p>{`${dt} 2027`}</p>:
                          <><p>{dt}</p>
                          <p>{tm}</p></>}
                          <p><em>{e.loc}</em></p>
                          {e.dress && <span className="dcs">DRESS CODE · {e.dress.toUpperCase()}</span>}
                          {e.sched && (
                            <div className="sch">
                              {e.sched.map((r) => (
                                <p key={r[0]}><b>{r[0]}</b> — {r[1]}</p>
                              ))}
                            </div>
                          )}
                          <a className="cal" href={calendarLink(e)} target="_blank" rel="noopener noreferrer">ADD TO CALENDAR</a>
                        </div>
                      </div>
                    </div>
                    <div className="rl" />
                  </div>
                </div>
                <p className={'edt rv ' + (left ? 'r' : 'l')}>{dt}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
