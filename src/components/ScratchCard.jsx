import React from "react"
import { useEffect, useRef } from 'react';
import { C, nm } from '../config';
import { fmt } from '../lib/format';

/** "Scratch to reveal" card. Calls onReveal() once ~45% has been scratched away. */
export default function ScratchCard({ onReveal }) {
  const wrap = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const c = canvas.current;
    const w = wrap.current;
    let ctx;
    let done = false;
    let down = false;
    let moves = 0;

    function init() {
      // offsetWidth/Height ignore the CSS "pop" transform that is still animating when this runs
      const width = w.offsetWidth;
      const height = w.offsetHeight;
      const dpr = window.devicePixelRatio || 1;
      c.width = width * dpr;
      c.height = height * dpr;
      ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.scale(dpr, dpr);
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, '#b16f23');
      g.addColorStop(0.3, '#f3d489');
      g.addColorStop(0.55, '#dea645');
      g.addColorStop(0.8, '#fff1b8');
      g.addColorStop(1, '#b16f23');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(122,14,22,.35)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 9; i++) {
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 16 + i * 14, 0, 7);
        ctx.stroke();
      }
      ctx.fillStyle = '#7a0e16';
      ctx.font = '400 22px "Cinzel Decorative",serif';
      ctx.textAlign = 'center';
      ctx.fillText('SCRATCH HERE', width / 2, height / 2 + 8);
      ctx.globalCompositeOperation = 'destination-out';
    }

    function scratch(e) {
      if (!down || done) return;
      const r = c.getBoundingClientRect();
      const k = r.width ? c.offsetWidth / r.width : 1;
      ctx.beginPath();
      ctx.arc((e.clientX - r.left) * k, (e.clientY - r.top) * k, 24, 0, 7);
      ctx.fill();
      check();
    }

    function check() {
      if (++moves % 8) return;
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      let cleared = 0;
      for (let i = 3; i < d.length; i += 64) if (d[i] < 128) cleared++;
      if (cleared / (d.length / 64) > 0.45) {
        done = true;
        c.style.opacity = 0;
        c.style.pointerEvents = 'none';
        onReveal?.();
      }
    }

    const onDown = (e) => {
      down = true;
      c.setPointerCapture(e.pointerId);
      scratch(e);
    };
    const onUp = () => (down = false);
    c.addEventListener('pointerdown', onDown);
    c.addEventListener('pointermove', scratch);
    c.addEventListener('pointerup', onUp);
    c.addEventListener('pointercancel', onUp);

    // draw the gold foil only when the card scrolls into view (and the display font is ready)
    const io = new IntersectionObserver(
      (es, o) => {
        if (es[0].isIntersecting) {
          o.disconnect();
          const ready = document.fonts?.load('400 22px "Cinzel Decorative"') ?? Promise.resolve();
          ready.then(init, init);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(w);

    return () => {
      io.disconnect();
      c.removeEventListener('pointerdown', onDown);
      c.removeEventListener('pointermove', scratch);
      c.removeEventListener('pointerup', onUp);
      c.removeEventListener('pointercancel', onUp);
    };
  }, [onReveal]);

  return (
    <section className="sec sc">
      <div className="in">
        <p className="eyebrow rv">Save the Date</p>
        <p className="h2 rv">We're Getting Married!</p>
        <p className="rv" style={{ fontStyle: 'italic' }}>Scratch the card below to reveal it</p>
        <div className="scw rv pop" id="scw" ref={wrap}>
          <div className="rev">
            <p className="eyebrow">THE WEDDING OF</p>
            <h3>{nm}</h3>
            <p className="eyebrow" style={{ marginTop: '.3rem' }}>
              {fmt(C.date, { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase()}
            </p>
          </div>
          <canvas ref={canvas} />
        </div>
      </div>
    </section>
  );
}
