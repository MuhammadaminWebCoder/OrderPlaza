// The Order Plaza mark, traced from the logo: four ribbons rising like a tower (the inner pair taller, domed at the
// top, split by a thin gap), all flaring out at the foot, and a small pointed arch between the inner two.
// One symmetric drawing in a 635 × 846 box; used on the maket's crown, its back band, the lobby wall and the favicon.
const L = [
  'M248 118 L248 520 C248 660 170 765 0 846 C105 780 185 660 185 500 L185 156 Q188 122 228 118 Z',   // outer ribbon
  'M310 2 L310 600 C310 705 235 775 92 822 C185 760 260 660 260 520 L260 40 Q262 4 310 2 Z',          // inner ribbon
];
const mirror = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${635 - +x} ${y}`);
export const MARK = {
  w: 635, h: 846,
  paths: [...L, ...L.map(mirror), 'M317.5 646 C310 700 280 760 232 786 Q317.5 772 403 786 C355 760 325 700 317.5 646 Z'],   // and the arch
};
// as one SVG path string (for an <svg> or a favicon)
export const MARK_D = MARK.paths.join(' ');

// draw the mark on a 2D canvas: centred on x, its foot at y, hh tall
export function drawMark(g, x, y, hh, color) {
  const k = hh / MARK.h;
  g.save();
  g.translate(x - (MARK.w * k) / 2, y - hh); g.scale(k, k);
  g.fillStyle = color;
  for (const d of MARK.paths) g.fill(new Path2D(d));
  g.restore();
}
export const MARK_W = MARK.w / MARK.h;               // width of the mark for a height of 1

// the lettering of the logo: a geometric sans, "ORDER PLAZA" in semibold, "BUSINESS CENTER" light and spaced wide
export const LOGO_FONT = 'Montserrat, "Segoe UI", system-ui, sans-serif';
// one line of the logo's lettering, centred on x with its baseline at y; cap is the height of the capitals in pixels.
// track is the letter spacing in ems; maxW squeezes it if it would be wider. Returns the width drawn.
export function drawWords(g, text, x, y, cap, color, { weight = 600, track = 0.02, maxW = 0 } = {}) {
  const size = cap / 0.7;                             // Montserrat's capitals are 0.7 em
  g.save();
  g.font = `${weight} ${size}px ${LOGO_FONT}`; g.fillStyle = color; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  const sp = size * track, chars = [...text];
  const adv = chars.map(ch => g.measureText(ch).width);
  const wd = adv.reduce((a, b) => a + b, 0) + sp * (chars.length - 1);
  const sx = maxW && wd > maxW ? maxW / wd : 1;
  g.translate(x - (wd * sx) / 2, y); g.scale(sx, 1);
  // letter by letter, so the spacing is the same in every browser (and kerning pairs matter little in capitals)
  let px = 0;
  chars.forEach((ch, i) => { g.fillText(ch, px, 0); px += adv[i] + sp; });
  g.restore();
  return wd * sx;
}
export function wordsWidth(g, text, cap, { weight = 600, track = 0.02 } = {}) {
  const size = cap / 0.7;
  g.save(); g.font = `${weight} ${size}px ${LOGO_FONT}`;
  const w = [...text].reduce((a, ch) => a + g.measureText(ch).width, 0) + size * track * ([...text].length - 1);
  g.restore();
  return w;
}

// the whole logo stacked as on the sign: the mark, "ORDER PLAZA" under it and, if sub, "BUSINESS CENTER" under that.
// Fits the box x0..x0+w, y0..y0+h.
export function drawLogo(g, x0, y0, w, h, color, { sub = true, subColor = color } = {}) {
  const cx = x0 + w / 2;
  // proportions of the original: mark 0.62 of the height, name caps 0.105, business-center caps 0.045
  const k = Math.min(h, w / 0.95);
  const top = y0 + (h - k) / 2;
  drawMark(g, cx, top + k * 0.62, k * 0.6, color);
  drawWords(g, 'ORDER PLAZA', cx, top + k * (sub ? 0.82 : 0.9), k * (sub ? 0.11 : 0.13), color, { maxW: w * 0.98 });
  if (sub) drawWords(g, 'BUSINESS CENTER', cx, top + k * 0.95, k * 0.048, subColor, { weight: 400, track: 0.36, maxW: w * 0.98 });
}
