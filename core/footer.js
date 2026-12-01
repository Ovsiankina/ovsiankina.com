// The footer under the last section (index.html): the other spelling of the name, in words only (mostoslavsky.com
// redirects here), so the page answers to it when search engines autocorrect Mostoslavski to Mostoslavsky.
// Its English words are in index.html, so they are in the page before any script runs; it stays invisible
// (.pending) until the sections are in, or it would sit alone at the top of the empty page for a moment.
// Follows the language like the top bar: its words dither out and back in with every other text.
import { lang, localized } from './lang.js';

const WORDS = { en: 'Sometimes spelled Mostoslavsky.', fr: 'Parfois écrit Mostoslavsky.' };

export function footer() {
  const el = document.querySelector('.site-footer');
  if (!el) return;
  const words = el.querySelector('.words');
  const label = () => { words.textContent = WORDS[lang] || WORDS.en; };
  label();
  localized({ words: () => [words], relang: label });
  el.classList.remove('pending');
}
