// The rift: the purple screen just above the section it leads into, the horizon glow growing as it scrolls in
// (from the end screen of the original). The section owning it re-exports it as its leadIn (core/site.js).
// Written for the swirl page; while that page is hidden (sections/sections.js) it leads into bouldering instead.
// Once the transition has played it folds into a short purple break (no glow) for the rest of the visit: the rupture
// is only ever seen in context, walking down into it or through a replay.
// Styled in rift.css (class "rift-leadin"), whichever section owns it.
import config from './config.js';
import { createGlow, rgb01 } from './glow.js';
import { sh } from '../../core/viewport.js';

const clamp01 = x => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export const leadIn = {
  edges: { top: config.leadIn.bg, bottom: config.leadIn.bg },
  dwell: config.leadIn.dwell,
  mount(el) {
    el.classList.add('rift-leadin');
    el.style.setProperty('--leadin-bg', config.leadIn.bg);
    el.style.setProperty('--leadin-folded', sh(config.leadIn.folded));
    let glow = null, io = null, raf = 0, visible = false;

    // core calls it once the transition has run, just before parking the page on the section it leads into
    const onPlayed = () => {
      el.classList.add('folded');
      visible = false; cancelAnimationFrame(raf); raf = 0;
      io?.disconnect(); io = null;
      if (glow) {
        glow.canvas.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext();   // free it, it never comes back
        glow.canvas.remove(); glow = null;
      }
    };

    try { glow = createGlow(); } catch (e) { console.error('[eye lead-in] glow', e); }   // no WebGL: plain purple
    if (!glow) return { onPlayed };
    glow.canvas.classList.add('glow');
    glow.canvas.setAttribute('aria-hidden', 'true');
    el.prepend(glow.canvas);
    const base = rgb01(config.leadIn.bg);

    // driven exactly like the original: progress = how far the screen has scrolled into it
    function frame(now) {
      raf = 0;
      if (!visible || !glow) return;
      const time = now / 1000;
      const p = clamp01(1 - el.getBoundingClientRect().top / innerHeight);
      if (p > 0) {
        const e = smooth(0.25, 0.95, p);
        const flick = p > 0.97 ? 0.93 + 0.07 * Math.sin(time * 23) * Math.sin(time * 7.3) : 1;
        glow.draw(time, e * flick, smooth(0.35, 1, p), 0, base);
      } else glow.draw(time, 0, 0, 0, base);
      raf = requestAnimationFrame(frame);
    }
    io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    glow.draw(0, 0, 0, 0, base);
    return { onPlayed };
  },
};
