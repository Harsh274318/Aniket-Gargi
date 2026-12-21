import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Arch from './Arch';
import { C } from '../config';

const GAL = C.gallery;
const N = GAL.length;
const pad = (x) => String(x).padStart(2, '0');

function Lightbox({ index, onClose, onNav }) {
  const touchX = useRef(0);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNav(index - 1);
      if (e.key === 'ArrowRight') onNav(index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, onClose, onNav]);

  const g = open ? GAL[index] : null;
  return createPortal(
    <div
      id="lb"
      className={open ? 'on' : ''}
      onClick={(e) => e.target.id === 'lb' && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(d) > 50) onNav(index + (d < 0 ? 1 : -1));
      }}
    >
      {g && (
        <div
          id="lbi"
          key={index}
          style={{ backgroundImage: `url("${g.src}")`, backgroundPosition: 'center', backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundColor: '#ffd9a0' }}
        />
      )}
      <div id="lbc">{g && `${g.caption.toUpperCase()}  ·  ${index + 1}/${N}`}</div>
      <button className="lbb" id="lbp" aria-label="Previous photo" onClick={() => onNav(index - 1)}>‹</button>
      <button className="lbb" id="lbn" aria-label="Next photo" onClick={() => onNav(index + 1)}>›</button>
      <button className="lbb" id="lbx" aria-label="Close" onClick={onClose}>✕</button>
    </div>,
    document.body
  );
}

export default function Gallery() {
  const [ci, setCi] = useState(0);
  const [lb, setLb] = useState(null);
  const [height, setHeight] = useState(389);
  const root = useRef(null);
  const firstFrame = useRef(null);
  const hovering = useRef(false);
  const visible = useRef(false);
  const touchX = useRef(0);

  const go = (i) => setCi(((i % N) + N) % N);
  const openLb = (i) => setLb(((i % N) + N) % N);
  const closeLb = useCallback(() => setLb(null), []);
  const navLb = useCallback((i) => setLb(((i % N) + N) % N), []);

  /* stage height follows the arch height (it depends on the screen width) */
  useLayoutEffect(() => {
    const measure = () => firstFrame.current && setHeight(firstFrame.current.offsetHeight + 40);
    measure();
    const t = setTimeout(measure, 600);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, []);

  /* autoplay every 4.5s while visible and not hovered / touched */
  useEffect(() => {
    const io = new IntersectionObserver((es) => (visible.current = es[0].isIntersecting));
    io.observe(root.current);
    const id = setInterval(() => {
      if (visible.current && !hovering.current) setCi((c) => (c + 1) % N);
    }, 4500);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, []);

  const half = Math.floor(N / 2);

  return (
    <section className="sec gal">
      <div className="in">
        <p className="eyebrow rv">Moments to treasure</p>
        <p className="h2 rv">Royal Gallery</p>
        <div
          className="cf"
          ref={root}
          onMouseEnter={() => (hovering.current = true)}
          onMouseLeave={() => (hovering.current = false)}
        >
          <div
            className="cfs"
            style={{ height }}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
              hovering.current = true;
            }}
            onTouchEnd={(e) => {
              const d = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(d) > 40) go(ci + (d < 0 ? 1 : -1));
              hovering.current = false;
            }}
          >
            {GAL.map((g, i) => {
              const o = ((i - ci + N + half) % N) - half;
              const m = Math.max(-2.5, Math.min(2.5, o));
              const h = Math.abs(m);
              return (
                <Arch
                  key={g.src}
                  k={i + 2}
                  className="o cfr"
                  style={{
                    transform: `translateX(${o * 100 - 50}%) translateZ(${-140 * h}px) rotateY(${-32 * m}deg) scale(${1 - 0.12 * Math.min(h, 1.5)})`,
                    opacity: Math.max(0, Math.min(1, 2.6 - h)),
                    zIndex: 10 - Math.round(3 * h),
                    pointerEvents: h > 2 ? 'none' : 'auto',
                  }}
                  onClick={() => (ci === i ? openLb(i) : go(i))}
                  frameRef={i === 0 ? firstFrame : undefined}
                  photo={g.src}
                />
              );
            })}
          </div>
          <div className="cfc">
            <p id="cfn">{GAL[ci].caption}</p>
            <small id="cfk">{pad(ci + 1)} / {pad(N)}</small>
          </div>
          <div className="cfb">
            <button type="button" id="cfp" aria-label="Previous photo" onClick={() => go(ci - 1)}>‹</button>
            <div id="cft">
              {GAL.map((g, i) => (
                <button
                  key={g.src}
                  type="button"
                  className={'cth' + (i === ci ? ' on' : '')}
                  aria-label={'Show photo ' + (i + 1)}
                  style={{ background: `url("${g.src}") center/cover #ffd9a0` }}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <button type="button" id="cfx" aria-label="Next photo" onClick={() => go(ci + 1)}>›</button>
          </div>
        </div>
      </div>
      <Lightbox index={lb} onClose={closeLb} onNav={navLb} />
    </section>
  );
}
