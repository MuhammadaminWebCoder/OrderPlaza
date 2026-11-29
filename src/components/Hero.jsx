import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HERO } from '../data/hero.js';
import { gsap, still, finePointer, magnetic, countUp } from '../lib/motion.js';
import HeroFilm from './hero/HeroFilm.jsx';
import HeroSlate from './hero/HeroSlate.jsx';
import HeroTitle from './hero/HeroTitle.jsx';
import HeroStats from './hero/HeroStats.jsx';
import '../styles/hero.css';

// The opening, cut like the first shot of a film: black screen, the letterbox opens on the street, the slate and the
// timecode come up, the name rises letter by letter out of its mask, then the words, the two ways in and the four
// numbers. Scrolling on, the shot pushes in and the title drifts up. All of it waits for the loading screen to open;
// with reduced motion nothing moves and everything is simply there.
export default function Hero() {
  const root = useRef(null);
  const [started, setStarted] = useState(false);
  const [video, setVideo] = useState(null);

  // start when the loading screen opens (or at once if there is none)
  useEffect(() => {
    const go = () => setStarted(true);
    if (window.__preloaderOpen || !document.documentElement.classList.contains('is-preloading')) go();
    else addEventListener('preloader:open', go, { once: true });
    return () => removeEventListener('preloader:open', go);
  }, []);

  // before the first paint: the pieces that will move in are put in their starting places
  useLayoutEffect(() => {
    if (still) return;
    const q = gsap.utils.selector(root);
    gsap.set(q('.hx-bar'), { scaleY: 1 });
    gsap.set(q('.hx-media'), { scale: 1.16 });
    gsap.set(q('.hx-ch'), { yPercent: 118, rotate: 6 });
    gsap.set(q('.hx-sub > span, .hx-slate > *, .hx-lead, .hx-actions > *, .hx-stat, .hx-cue'), { autoAlpha: 0, y: 26 });
    gsap.set(q('.hx-rule'), { scaleX: 0 });
  }, []);

  useEffect(() => {
    if (!started || still) return;
    const q = gsap.utils.selector(root), undo = [];
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to(q('.hx-bar'), { scaleY: 0.16, duration: 1.6, ease: 'expo.inOut' }, 0)                 // the letterbox opens
      .to(q('.hx-media'), { scale: 1.04, duration: 2.6, ease: 'power3.out' }, 0.1)               // and the camera settles
      .to(q('.hx-slate > *'), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.9)
      .to(q('.hx-line-1 .hx-ch'), { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.045 }, 1.0)
      .to(q('.hx-line-2 .hx-ch'), { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.045 }, 1.18)
      .to(q('.hx-sub > span'), { autoAlpha: 1, y: 0, duration: 1 }, 1.7)
      .to(q('.hx-rule'), { scaleX: 1, duration: 1.4, ease: 'expo.inOut' }, 1.6)
      .to(q('.hx-lead'), { autoAlpha: 1, y: 0, duration: 1 }, 1.85)
      .to(q('.hx-actions > *'), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 2.0)
      .to(q('.hx-stat'), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 }, 2.15)
      .to(q('.hx-cue'), { autoAlpha: 1, y: 0, duration: 0.8 }, 2.6);
    q('.hx-num').forEach((el, i) => countUp(tl, el, +el.dataset.v, +el.dataset.dec, 2.2 + i * 0.09));

    // scrolling away: the shot pushes in and darkens, the title drifts up faster than the page, the bars close a little.
    // Built once the opening has played, so it starts from where the opening ends (built earlier, scrolling back to
    // the top would bring back the closed letterbox)
    let st = null;
    tl.add(() => {
      tl.kill();
      st = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 } });
      st.to(q('.hx-media'), { scale: 1.18, yPercent: 8, ease: 'none' }, 0)
        .to(q('.hx-shade'), { opacity: 1, ease: 'none' }, 0)
        .to(q('.hx-title'), { yPercent: -38, ease: 'none' }, 0)
        .to(q('.hx-side, .hx-stats, .hx-slate, .hx-cue'), { autoAlpha: 0, y: -40, ease: 'none' }, 0)
        .to(q('.hx-bar'), { scaleY: 0.3, ease: 'none' }, 0);
    }, '+=0.1');

    // the pointer moves the layers a little against each other (only with a mouse)
    if (finePointer) {
      const tx = gsap.quickTo(q('.hx-title'), 'x', { duration: 1.2, ease: 'power3.out' }), mx = gsap.quickTo(q('.hx-media'), 'x', { duration: 1.6, ease: 'power3.out' });
      const my = gsap.quickTo(q('.hx-media'), 'y', { duration: 1.6, ease: 'power3.out' });
      const move = e => { const kx = e.clientX / innerWidth - 0.5, ky = e.clientY / innerHeight - 0.5; tx(kx * -18); mx(kx * 22); my(ky * 14); };
      root.current.addEventListener('pointermove', move);
      undo.push(() => root.current?.removeEventListener('pointermove', move));
    }
    q('.hx-actions .btn').forEach(b => undo.push(magnetic(b)));
    return () => { tl.kill(); st?.scrollTrigger?.kill(); st?.kill(); undo.forEach(f => f()); };
  }, [started]);

  return (
    <section className="hx" id="bino-kirish" aria-labelledby="hero-title" ref={root}>
      <HeroFilm film={HERO.film} started={started} onVideo={setVideo} />
      <HeroSlate scenes={HERO.scenes} place={HERO.place} coords={HERO.coords} video={video} />
      <div className="hx-body">
        <HeroTitle lines={HERO.title} subtitle={HERO.subtitle} />
        <span className="hx-rule" aria-hidden="true" />
        <div className="hx-side">
          <p className="hx-lead">{HERO.lead}</p>
          <div className="hx-actions">
            {HERO.actions.map(a => <a key={a.href} className={`btn ${a.primary ? 'hx-btn-primary' : 'hx-btn-ghost'}`} href={a.href}><span>{a.label}</span></a>)}
          </div>
        </div>
        <HeroStats stats={HERO.stats} />
      </div>
      <a className="hx-cue" href="#bino" aria-label={HERO.scroll}><span>{HERO.scroll}</span><i aria-hidden="true" /></a>
    </section>
  );
}
