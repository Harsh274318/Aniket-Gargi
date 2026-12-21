import React from "react"
import { useEffect, useRef } from 'react';

/** Thin gold scroll-progress bar at the top of the page */
export default function ProgressBar() {
  const bar = useRef(null);
  useEffect(() => {
    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.current.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <div id="pb" ref={bar} style={{ transform: 'scaleX(0)' }} />;
}
