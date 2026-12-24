import { useEffect, useRef } from 'react';

/* warm golden tones: no dark browns (they read as soil), nothing too pale for the cream background */
const SAND = ['#d9a441', '#e3b457', '#cf9a3a', '#ebc36b', '#c99236'];
const HOT = '.btn, .cal, .cth, #cfp, #cfx, .stp button';
const COL = 3; // width of one slice of the heap, px
const MAX = 70; // the heap never grows taller than this, px
const WAIT = 10000; // the heap starts to vanish this long after the last grain has settled, ms

/** Fine dry sand slides off the top edge of a button when the cursor moves over it, falls, and heaps up at the bottom of the screen. */
export default function SandPuff() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const c = ref.current;
    const ctx = c.getContext('2d');
    let grains = [];
    let clouds = [];
    let raf = 0;
    let lastMove = 0;
    let lastEl = null;
    let timer = 0;
    let fading = false;

    /* any new sand or sweep cancels the clean-up */
    const wake = () => {
      clearTimeout(timer);
      timer = 0;
      fading = false;
    };

    let pile = new Float32Array(0); // height of fallen sand in every slice along the bottom of the screen

    /* dry sand can't stand steep: whatever is too high slides to the neighbours */
    const settle = () => {
      for (let pass = 0; pass < 6; pass++) {
        for (let k = 0; k < pile.length - 1; k++) {
          const i = pass % 2 ? pile.length - 2 - k : k;
          const d = pile[i] - pile[i + 1];
          if (Math.abs(d) > 1.6) {
            const move = (d - Math.sign(d) * 1.6) / 2;
            pile[i] -= move;
            pile[i + 1] += move;
          }
        }
      }
    };

    const drawPile = () => {
      const H = window.innerHeight;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(0, H);
      pile.forEach((h, i) => ctx.lineTo(i * COL + COL / 2, H - h));
      ctx.lineTo(window.innerWidth, H);
      ctx.closePath();
      ctx.fillStyle = '#d9a441';
      ctx.fill();
      /* speckles, fixed per slice so the heap looks grainy without flickering */
      for (let i = 0; i < pile.length; i++) {
        for (let y = 1, k = 0; y < pile[i]; y += 2.3, k++) {
          const n = (i * 73 + k * 151) % 97;
          ctx.fillStyle = SAND[n % SAND.length];
          if (n % 13 === 0) ctx.fillStyle = '#fff1c4';
          ctx.fillRect(i * COL + (n % 3), H - y - 1, 1.4, 1.4);
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      /* match the part of the screen that is visible right now: on phones 100vh ignores the address bar */
      c.style.width = `${window.innerWidth}px`;
      c.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const next = new Float32Array(Math.ceil(window.innerWidth / COL));
      next.set(pile.subarray(0, next.length));
      pile = next;
      drawPile(); // resizing wipes the canvas
    };
    resize();

    /* lots of tiny grains that slip off the top edge: a small hop, then they pour down */
    const burst = (el, x, n, power = 1) => {
      wake();
      const r = el.getBoundingClientRect();
      const top = el.matches('.btn') ? r.top + 3 : r.top + r.height * 0.3;
      const x0 = Math.max(r.left + 6, Math.min(r.right - 6, x));
      for (let i = 0; i < n; i++) {
        const spread = (Math.random() + Math.random() - 1) * 22 * power; // thickest under the cursor
        grains.push({
          x: Math.max(r.left + 2, Math.min(r.right - 2, x0 + spread)),
          y: top + Math.random() * 3,
          vx: 0.15 + (Math.random() - 0.5) * 1.1 * power,
          vy: -Math.random() * 1.1 * power,
          s: 0.7 + Math.random() * Math.random() * 1.3, // mostly dust-fine, a few bigger
          landed: false,
          color: SAND[(Math.random() * SAND.length) | 0],
        });
      }
      clouds.push({ x: x0, y: top + 4, r: 5, life: 1, big: power > 1 });
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      grains = grains.filter((p) => !p.landed);
      clouds = clouds.filter((p) => p.life > 0);
      /* faint powder haze, wide and flat, drifting with the wind */
      for (const k of clouds) {
        k.r += k.big ? 1.1 : 0.7;
        k.x += 0.5;
        k.y += 0.4;
        k.life -= 0.04;
        ctx.save();
        ctx.translate(k.x, k.y);
        ctx.scale(1.8, 0.7);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, k.r);
        g.addColorStop(0, `rgba(227,180,87,${Math.max(0, k.life) * 0.22})`);
        g.addColorStop(1, 'rgba(227,180,87,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, k.r, 0, 6.3);
        ctx.fill();
        ctx.restore();
      }
      ctx.lineCap = 'round';
      for (const p of grains) {
        p.vy = Math.min(6, p.vy + 0.13); // gravity, capped by air drag
        p.vx = p.vx * 0.97 + 0.012; // a light breeze, left to right
        p.x += p.vx;
        p.y += p.vy;
        const i = Math.max(0, Math.min(pile.length - 1, Math.floor(p.x / COL)));
        if (p.vy > 0 && p.y >= window.innerHeight - pile[i]) {
          pile[i] = Math.min(MAX, pile[i] + (p.add ?? p.s * 2)); // the grain joins the heap
          p.landed = true;
          continue;
        }
        /* drawn as a tiny stroke along its path: a grain, not a round pebble */
        ctx.strokeStyle = Math.random() < 0.03 ? '#fff1c4' : p.color; // now and then one glints
        ctx.lineWidth = p.s;
        ctx.beginPath();
        ctx.moveTo(p.x - p.vx * 0.4, p.y - p.vy * 0.4);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      if (fading) pile.forEach((h, i) => (pile[i] = Math.max(0, h - 0.45))); // sinks away in about 2.5 s
      settle();
      drawPile();
      const left = pile.some((h) => h > 0.3);
      if (grains.length || clouds.length || (fading && left)) {
        raf = requestAnimationFrame(tick);
        return;
      }
      raf = 0;
      if (fading) {
        fading = false;
        pile.fill(0);
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      } else if (left) {
        clearTimeout(timer);
        timer = setTimeout(() => {
          fading = true;
          if (!raf) raf = requestAnimationFrame(tick);
        }, WAIT);
      }
    };

    /* sweeping through the heap digs sand out and flings it around; it lands again, spread wider */
    let lastX = null;
    const sweep = (e) => {
      const push = lastX === null ? 0 : Math.max(-30, Math.min(30, e.clientX - lastX)); // cursor speed and direction
      lastX = e.clientX;
      const H = window.innerHeight;
      const mid = Math.floor(e.clientX / COL);
      if (mid < 0 || mid >= pile.length || pile[mid] < 1 || e.clientY < H - pile[mid] - 10) return;
      wake();
      let dug = 0;
      for (let i = Math.max(0, mid - 8); i <= Math.min(pile.length - 1, mid + 8); i++) {
        const take = pile[i] * 0.45 * (1 - Math.abs(i - mid) / 9);
        pile[i] -= take;
        dug += take;
      }
      const n = Math.min(70, Math.ceil(dug / 3));
      for (let k = 0; k < n; k++) {
        const x = e.clientX + (Math.random() - 0.5) * 36;
        const i = Math.max(0, Math.min(pile.length - 1, Math.floor(x / COL)));
        grains.push({
          x,
          y: H - pile[i] - 2,
          vx: (x < e.clientX ? -1 : 1) * Math.random() * 4.5 + push * 0.18,
          vy: -(1 + Math.random() * 3.8),
          s: 0.8 + Math.random() * 1.2,
          add: dug / n, // carries exactly what was dug out, so no sand appears or vanishes
          landed: false,
          color: SAND[(Math.random() * SAND.length) | 0],
        });
      }
      if (n && !raf) raf = requestAnimationFrame(tick);
    };

    const hot = (e) => (e.target instanceof Element ? e.target.closest(HOT) : null);
    const onMove = (e) => {
      sweep(e);
      if (e.pointerType === 'touch') return;
      const el = hot(e);
      if (!el) {
        lastEl = null;
        return;
      }
      if (el !== lastEl) {
        lastEl = el;
        burst(el, e.clientX, 90, 1.2); // entering a button: a bigger shake
        return;
      }
      const now = performance.now();
      if (now - lastMove < 40) return;
      lastMove = now;
      burst(el, e.clientX, 28);
    };
    const onDown = (e) => {
      lastX = null;
      sweep(e);
      const el = hot(e);
      if (el) burst(el, e.clientX, 220, 1.8);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('resize', resize);
    window.visualViewport?.addEventListener('resize', resize); // address bar showing or hiding
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', resize);
      window.visualViewport?.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="sandpuff" aria-hidden="true" />;
}
