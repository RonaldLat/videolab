
import { makeProject } from '@motion-canvas/core';

import intro from './scenes/1.intro?scene';
import oppression from './scenes/2.oppression?scene';
import tribute from './scenes/3.tribute?scene';
import plan from './scenes/4.plan?scene';
import assasination from './scenes/5.assasination?scene';
import escape from './scenes/6.escape?scene';
import victory from './scenes/7.victory?scene';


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
