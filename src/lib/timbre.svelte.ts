import settings from './settings.js';

let timbre = $state({
  value: settings.get('timbre')
});

export type Timbre = 'sawtooth'
| 'sine'
| 'square'
| 'triangle';

const timbres: Timbre[] = [
  'square',
  'sawtooth',
  'triangle',
  'sine'
];

const initialIndex = timbres.indexOf(timbre.value);

let currentIndex = initialIndex >= 0 ? initialIndex : 0;

export const setTimbre = (newTimbre: Timbre) => {
  timbre.value = newTimbre;
  settings.set('timbre', newTimbre);
  currentIndex = timbres.indexOf(newTimbre);
}

export const nextTimbre = () => {
  if(currentIndex >= timbres.length - 1) {
    currentIndex = 0;
  } else {
    currentIndex++;
  }
  timbre.value = timbres[currentIndex];
  settings.set('timbre', timbre.value);
}

export default timbre;
