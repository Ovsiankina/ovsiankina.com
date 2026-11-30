// The midnight swirl page: the first hobby / artistic section, reached through the eye. Not finished yet: the swirl
// (swirl.js, from sections/balanki.html) under a work-in-progress tag, arrows down to the next section, and a replay
// button that plays the eye transition again.
// Its lead-in is the rift (leadin.js): the end screen of the original, purple, the horizon glow growing as it scrolls in.
// HIDDEN FOR NOW: commented out in sections/sections.js, kept for later. Its rift and transition open bouldering meanwhile.
import t from './content.js';
import config from './config.js';
import { createSwirl } from './swirl.js';
import { replayButton } from '../../core/replay.js';

export const id = 'eye';
export const title = 'Eye';
export const edges = { top: config.colors.night, bottom: config.colors.night };
export const bleed = config.swirl.bleed;   // the swirl runs on under the joins above and below

export { leadIn } from './leadin.js';   // the rift above it, also used by bouldering while this page is hidden

// pixel-art chevron, 9 x 5 cells; drawn as rects so it stays crisp at any scale
const CHEVRON = ['##.....##', '.##...##.', '..##.##..', '...###...', '....#....'];
const chevron = () => `<svg class="chev" viewBox="0 0 9 5" shape-rendering="crispEdges" aria-hidden="true">${
  CHEVRON.flatMap((row, y) => [...row].map((c, x) => c === '#' ? `<rect x="${x}" y="${y}" width="1" height="1"/>` : '')).join('')}</svg>`;

export async function mount(root, env) {
  root.innerHTML = `
    <canvas class="swirl" aria-hidden="true"></canvas>
    <p class="wip">${t('wip')}</p>
    <button class="next" type="button" aria-label="${t('nextLabel')}">
      <span class="next-label">${t('next')}</span>
      ${chevron()}${chevron()}${chevron()}
    </button>`;
  const canvas = root.querySelector('.swirl');
  let swirl = null;
  try { swirl = createSwirl(canvas, { reduced: env.reduced }); } catch (e) { console.error('[eye] swirl', e); }   // no WebGL: plain night

  const wip = root.querySelector('.wip'), next = root.querySelector('.next'), nextLabel = root.querySelector('.next-label');
  next.addEventListener('click', () => env.nav.goTo(env.index + 1));
  const replayEl = replayButton(root, t('replay'), () => env.nav.goTo(env.index));
  const words = () => [wip, nextLabel, replayEl];
  function relang() {
    wip.textContent = t('wip');
    nextLabel.textContent = t('next');
    next.setAttribute('aria-label', t('nextLabel'));
    replayEl.textContent = t('replay');
  }
  if (!swirl) return { words, relang };

  canvas.addEventListener('click', () => swirl.replay());   // click or tap the swirl to replay its bloom
  new ResizeObserver(() => swirl.draw()).observe(canvas);

  // scrolled back onto (or into without the eye, e.g. up from a deep link further down): carry on, or start if
  // never seen. Never while a transition is running: the eye's arrival starts it in onEnter, once the white has shut
  let entered = false;
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) swirl.pause();
    else if (entered) swirl.resume();
    else if (!env.nav.busy) { entered = true; swirl.start(); }
  }, { rootMargin: '-1px 0px' }).observe(root);

  if (config.swirl.tuningPanel) {
    const { mountTuning } = await import('./tuning.js');
    mountTuning(root, swirl);
  }

  return {
    onEnter: () => { entered = true; swirl.start(); },   // every arrival through the eye blooms from the night
    onLeave: () => swirl.pause(),
    words,
    relang,
  };
}
