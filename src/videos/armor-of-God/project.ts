import { makeProject } from '@motion-canvas/core';
import intro from './scenes/intro?scene';
import intro_with_camera from './scenes/intro_with_camera?scene';
import final from './scenes/final?scene';
import belt_of_truth from './scenes/belt_of_truth?scene';
import shoes_of_peace from './scenes/shoes_of_peace?scene';
import title from './scenes/title?scene';

export default makeProject({
  name: 'Putting On The Armor of God',
  // scenes: [ intro_with_camera,intro,belt_of_truth,shoes_of_peace, final,],
  scenes: [title,shoes_of_peace],
});
