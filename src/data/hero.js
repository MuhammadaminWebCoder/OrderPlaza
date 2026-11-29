// The opening screen's content. Everything here is plain data: change the words, the numbers or the film here,
// the components only lay it out and move it.
export const HERO = {
  // the film behind the title: a muted loop; replace the file (or point src at another) to change it.
  // poster: the render shown at once and while the film loads (an id from images.js)
  film: { src: 'assets/video/hero-loop.mp4?v=1', poster: 'hero', alt: 'Order Plaza biznes-markazi — koʻchadan koʻrinish' },
  place: 'Toshkent · Yunusobod tumani',
  coords: '41.3340° N · 69.2782° E',
  title: ['Order', 'Plaza'],
  subtitle: 'biznes-markazi',
  lead: 'Sharof Rashidov shoh koʻchasi, 69. Birinchi qavatda savdo, yuqori qavatlarda ofislar; 9-qavatda ochiq terrasa, tepasida “Order Plaza” belgisi.',
  actions: [
    { href: '#maket', label: '3D maketni ochish', primary: true },
    { href: '#galereya', label: 'Vizualizatsiyalar' },
  ],
  // numbers count up when the title has landed; approx: shown with ≈
  stats: [
    { label: 'Qavatlar', value: 10, unit: '+ yerto‘la' },
    { label: 'Oʻlchami', value: 49.1, dec: 1, unit: '× 14,1 m' },
    { label: 'Balandlik', value: 37, approx: true, unit: 'm' },
    { label: 'Umumiy maydon', value: 7000, approx: true, unit: 'm²' },
  ],
  // the film slate in the corner runs through the building, a scene every few seconds
  scenes: [
    ['01', 'Fasad', 'Sharof Rashidov shoh koʻchasi'],
    ['02', 'Savdo qavati', '1-qavat · 7 ta doʻkon'],
    ['03', 'Ofislar', '2–8-qavatlar'],
    ['04', 'Terrasa', '9-qavat · ochiq terrasa'],
    ['05', 'Belgi', 'Tepada “Order Plaza”'],
  ],
  scroll: 'Pastga',
};
