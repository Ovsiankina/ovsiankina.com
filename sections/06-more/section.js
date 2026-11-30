// "More to come": the last section for now, after bouldering, in its colours. Just the words, nothing else.
// Reached through the fish wipe (transition.js, from bouldering's fish.js).
import t from './content.js';
import config from './config.js';

export const id = 'more';
export const title = t('title');
export const edges = { top: config.paper, bottom: config.paper };

export function mount(root) {
  root.style.setProperty('--more-paper', config.paper);
  root.style.setProperty('--more-ink', config.ink);
  root.innerHTML = `<p class="words">${t('words')}</p>`;
  const words = root.querySelector('.words');
  return {
    words: () => [words],
    relang() { words.textContent = t('words'); },
  };
}
