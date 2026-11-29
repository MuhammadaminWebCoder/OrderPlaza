// Motion helpers shared by the sections: GSAP with ScrollTrigger, magnetic buttons, numbers that count up.
// Everything checks reduced motion first and does nothing (the static page is complete without it).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduceMotion } from './img.js';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
export const still = reduceMotion;
export const finePointer = typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

// a button leans towards the pointer while it is near, and springs back when it leaves; returns a cleanup
export function magnetic(el, strength = 0.32) {
  if (still || !finePointer || !el) return () => {};
  const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' }), y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
  const move = e => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * strength); y((e.clientY - r.top - r.height / 2) * strength); };
  const leave = () => { x(0); y(0); };
  el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
  return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
}

// a number written the Uzbek way: decimal comma, thin space between thousands
export const fmt = (v, dec = 0) => {
  const [i, d] = v.toFixed(dec).split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? ',' + d : '');
};
// counts the element's number up from zero (into the timeline tl at position at)
export function countUp(tl, el, value, dec = 0, at = 0, dur = 1.6) {
  const o = { v: 0 };
  tl.to(o, { v: value, duration: dur, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v, dec); } }, at);
}
