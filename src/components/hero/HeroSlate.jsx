import { useEffect, useRef, useState } from 'react';
import { still } from '../../lib/motion.js';

// The film slate over the opening: the scene (a part of the building) changing every few seconds, the place and its
// coordinates, and a running timecode (from the film itself while it plays).
const tc = t => {
  const f = Math.floor(t * 24), p = n => String(n).padStart(2, '0');
  return `${p(Math.floor(f / 86400))}:${p(Math.floor(f / 1440) % 60)}:${p(Math.floor(f / 24) % 60)}:${p(f % 24)}`;
};

export default function HeroSlate({ scenes, place, coords, video }) {
  const [k, setK] = useState(0);
  const time = useRef(null);

  useEffect(() => {
    if (still || scenes.length < 2) return;
    const id = setInterval(() => setK(i => (i + 1) % scenes.length), 4200);
    return () => clearInterval(id);
  }, [scenes.length]);

  useEffect(() => {
    let raf = 0; const t0 = performance.now();
    const tick = () => { if (time.current) time.current.textContent = tc(video?.currentTime || (performance.now() - t0) / 1000); raf = requestAnimationFrame(tick); };
    if (!still) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [video]);

  const [no, name, note] = scenes[k];
  return (
    <div className="hx-slate">
      <div className="hx-slate-l">
        <span className="hx-rec" aria-hidden="true" />
        <span className="hx-scene" key={k}>
          <b>SC {no}</b><span>{name}</span><i>{note}</i>
        </span>
      </div>
      <div className="hx-slate-r">
        <span>{place}</span>
        <span className="hx-coords">{coords}</span>
        <span className="hx-tc" ref={time} aria-hidden="true">00:00:00:00</span>
      </div>
    </div>
  );
}
