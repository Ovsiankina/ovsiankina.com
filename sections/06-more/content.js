// Every word of the "more to come" section, in locales/en.json and locales/fr.json (i18next namespace "more",
// core/lang.js). Edit freely.
//   title   name of the section (admin shell list)
//   words   the only thing on it
import { translations } from '../../core/lang.js';
import en from './locales/en.json' with { type: 'json' };
import fr from './locales/fr.json' with { type: 'json' };

export default translations('more', { en, fr });
