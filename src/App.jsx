import { useCallback, useEffect, useRef, useState } from 'react';
import Gate from './components/Gate';
import Petals from './components/Petals';
import ProgressBar from './components/ProgressBar';
import MuteButton from './components/MuteButton';
import Hero from './components/Hero';
import SaveTheDate from './components/SaveTheDate';
import ScratchCard from './components/ScratchCard';
import Couple from './components/Couple';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Venue from './components/Venue';
import Rsvp from './components/Rsvp';
import Wishes from './components/Wishes';
import Contact from './components/Contact';
import Finale from './components/Finale';
import SandPuff from './components/SandPuff';
import { nm } from './config';

export default function App() {
  const [phase, setPhase] = useState('closed'); // closed -> open -> gone -> hidden
  const [petals, setPetals] = useState(false);
  const [bursts, setBursts] = useState([]);
  const opened = useRef(false);
  const timers = useRef([]);

  useEffect(() => {
    document.title = `The Wedding of ${nm}`;
    document.body.classList.add('locked');
    return () => timers.current.forEach(clearTimeout);
  }, []);

  /* fade/slide-in every .rv element the first time it scrolls into view */
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('show');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const openGate = () => {
    if (opened.current) return;
    opened.current = true;
    setPhase('open');
    timers.current.push(
      setTimeout(() => {
        document.body.classList.add('revealed');
        document.body.classList.remove('locked');
        window.scrollTo(0, 0);
        setPetals(true);
      }, 1700),
      setTimeout(() => setPhase('gone'), 2100),
      setTimeout(() => setPhase('hidden'), 3300)
    );
  };

  /* 40 petals rain down for ~7 seconds (RSVP accepted / card scratched) */
  const burst = useCallback(() => {
    const stamp = Date.now() + Math.random();
    const items = Array.from({ length: 40 }, (_, i) => ({
      id: `${stamp}-${i}`,
      gold: i % 2 === 1,
      left: Math.random() * 100,
      t: 3 + Math.random() * 3,
      d: Math.random(),
      turn: Math.random() > 0.5 ? 720 : -720,
    }));
    setBursts((b) => [...b, ...items]);
    setTimeout(() => setBursts((b) => b.filter((x) => !items.includes(x))), 7000);
  }, []);

  return (
    <>
      <div id="bd" />
      <ProgressBar />
      <Gate phase={phase} onOpen={openGate} />
      <Petals started={petals} bursts={bursts} />
      <MuteButton />
      <SandPuff />
      <main>
        <Hero />
        <SaveTheDate />
        <ScratchCard onReveal={burst} />
        <Couple />
        <Events />
        <Gallery />
        <Venue />
        <Rsvp onAccepted={burst} />
        <Wishes />
        <Contact />
        <Finale />
      </main>
    </>
  );
}
