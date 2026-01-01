
import { makeProject } from '@motion-canvas/core';

import intro from './scenes/1.intro?scene';
import oppression from './scenes/oppression?scene';
import tribute from './scenes/tribute?scene';
import plan from './scenes/plan?scene';
import assasination from './scenes/assasination?scene';
import escape from './scenes/escape?scene';
import victory from './scenes/victory?scene';


export default makeProject({
  // List all scenes in order
  scenes: [
    intro,      // 8 seconds
    oppression,
    tribute,
    plan,
    assasination,
    escape,
    victory
  ],
  audio: 'audio/narration.mp3',
})
