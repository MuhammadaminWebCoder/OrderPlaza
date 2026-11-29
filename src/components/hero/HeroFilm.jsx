import { useEffect, useRef } from 'react';
import { img, saveData, reduceMotion } from '../../lib/img.js';

// The film behind the opening: the poster render at once (it also tells the loading screen the page is ready), the
// muted loop fading in over it once the loading screen opens; it pauses while the hero is scrolled away.
// The letterbox bars and the grain sit over it; the hero's timeline moves them.
export default function HeroFilm({ film, started, onVideo }) {
  const box = useRef(null), photo = useRef(null);

  useEffect(() => {
    const ready = () => dispatchEvent(new Event('hero:ready'));
    const p = photo.current;
    if (p.complete) ready(); else { p.addEventListener('load', ready, { once: true }); p.addEventListener('error', ready, { once: true }); }
  }, []);

  useEffect(() => {
    if (!started || saveData || reduceMotion || !film.src) return;
    const v = document.createElement('video');
    // attributes, not just properties: iOS only autoplays a video that is muted and inline from the start
    for (const a of ['muted', 'playsinline', 'autoplay', 'loop']) v.setAttribute(a, '');
    Object.assign(v, { muted: true, loop: true, playsInline: true, autoplay: true, preload: 'auto', src: film.src });
    v.className = 'hx-video'; v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true;
    v.addEventListener('playing', () => v.classList.add('on'), { once: true });
    v.addEventListener('error', () => { v.remove(); onVideo?.(null); }, { once: true });
    box.current.appendChild(v); onVideo?.(v);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(box.current);
    return () => { io.disconnect(); v.remove(); onVideo?.(null); };
  }, [started, film.src]);

  return (
    <div className="hx-film" aria-hidden="false">
      <div className="hx-media" ref={box}>
        <img ref={photo} className="hx-poster" src={img.src(film.poster, 1400)} srcSet={img.srcset(film.poster)} sizes="100vw"
          width="5000" height="3536" alt={film.alt} fetchPriority="high" decoding="async" />
      </div>
      <div className="hx-shade" />
      <div className="hx-grain" aria-hidden="true" />
      <div className="hx-bar hx-bar-top" aria-hidden="true" />
      <div className="hx-bar hx-bar-bot" aria-hidden="true" />
    </div>
  );
}
