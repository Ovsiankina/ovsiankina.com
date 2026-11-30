// Into bouldering through the rift (sections/04-eye: the glow floods to white, shaking, then the white shuts onto
// the scene), while the swirl page it was made for is hidden. The fish wipe that used to lead in here is fish.js,
// now the way out, into "more to come".
import { play as rift } from '../04-eye/transition.js';

export async function play(t) {
  t.section?.hold?.();      // the scene stays blank under the cover, it starts on arrival (onEnter)
  await rift(t);
}
