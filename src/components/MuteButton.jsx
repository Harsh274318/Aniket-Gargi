import React from "react"
import { useEffect, useRef, useState } from 'react';

const NOTES = [392, 440, 523.25, 587.33, 659.25, 587.33, 523.25, 440];

/** Soft "chime" melody generated with WebAudio (no audio file needed). Hidden until the gate has opened. */
export default function MuteButton() {
  const [on, setOn] = useState(false);
  const ac = useRef(null);
  const loop = useRef(null);

  useEffect(() => () => clearInterval(loop.current), []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    if (!next) {
      clearInterval(loop.current);
      return;
    }
    ac.current = ac.current || new (window.AudioContext || window.webkitAudioContext)();
    ac.current.resume?.();
    let i = 0;
    const play = () => {
      const ctx = ac.current;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = NOTES[i++ % NOTES.length];
      g.gain.setValueAtTime(0, ctx.currentTime);
      g.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.6);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 1.7);
    };
    play();
    loop.current = setInterval(play, 900);
  };

  return (
    <button className="mute" id="mute" type="button" aria-label="Toggle sound" style={{ opacity: on ? 1 : 0.55 }} onClick={toggle}>
      ♪
    </button>
  );
}
