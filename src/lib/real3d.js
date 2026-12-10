// The realistic 3D model (blender/3d): ~66 MB of models, 4K shadows, glass that mirrors the street.
// Before it opens, the device is sized up:
//   'no'   — no WebGL 2 or a GPU that cannot hold its textures: it cannot draw the model at all, so it is not opened;
//   'weak' — very little memory or only 1-2 cores: it may hang the phone; a warning, and it opens only if asked again;
//   'lite' — a phone or a modest computer: it opens, the viewer lowers its own quality (?q=lite);
//   'ok'   — it opens as it is.
export const REAL3D_URL = 'blender/3d/index.html';
const SIZE_MB = 66;

function gpu() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return null;
    const r = { tex: gl.getParameter(gl.MAX_TEXTURE_SIZE), name: '' };
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) r.name = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return r;
  } catch (e) { return null; }
}

export function deviceTier() {
  const g = gpu();
  if (!g || g.tex < 4096) return 'no';
  const mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
  const phone = matchMedia('(pointer: coarse)').matches;
  // software rendering (no real GPU): it draws, but a frame of this scene takes seconds
  const soft = /swiftshader|llvmpipe|software|basic render/i.test(g.name);
  if (mem <= 1 || cores <= 2 || soft) return 'weak';
  if (mem <= 4 || cores <= 4 || phone) return 'lite';
  return 'ok';
}

const go = tier => { location.href = REAL3D_URL + (tier === 'ok' ? '' : '?q=lite'); };

function dialog(tier) {
  document.getElementById('r3d')?.remove();
  const d = document.createElement('div');
  d.id = 'r3d'; d.className = 'r3d'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'r3dT');
  const no = tier === 'no';
  d.innerHTML = `<div class="r3d-box">
    <p class="eyebrow">Real 3D model</p>
    <h3 id="r3dT">${no ? 'Bu qurilma modelni ocha olmaydi' : 'Qurilmangiz uchun ogʻir boʻlishi mumkin'}</h3>
    <p>${no
      ? 'Qurilmangiz brauzeri 3D grafikani (WebGL 2) qoʻllab-quvvatlamaydi yoki videokartasi juda kuchsiz. Model ochilmaydi. Yengilroq 3D maketni koʻrishingiz mumkin.'
      : `Model ≈${SIZE_MB} MB va juda ogʻir. Qurilmangiz xotirasi yoki protsessori kam: sahifa sekin ishlashi, telefon qizishi yoki qotib qolishi mumkin. Yengilroq 3D maketni koʻrish tavsiya etiladi.`}</p>
    <div class="r3d-btns">
      <a class="btn btn-gold" href="#maket" data-x>Yengil 3D maket</a>
      ${no ? '' : '<button class="btn btn-line" type="button" data-go>Baribir ochish</button>'}
      <button class="btn btn-line" type="button" data-x>Yopish</button>
    </div></div>`;
  const close = () => { d.remove(); removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') close(); };
  d.addEventListener('click', e => {
    if (e.target === d || e.target.closest('[data-x]')) close();
    if (e.target.closest('[data-go]')) { close(); go('lite'); }
  });
  addEventListener('keydown', esc);
  document.body.appendChild(d);
  d.querySelector('.btn')?.focus();
}

export function openReal3d(e) {
  e?.preventDefault();
  const tier = deviceTier();
  if (tier === 'no' || tier === 'weak') dialog(tier); else go(tier);
}
