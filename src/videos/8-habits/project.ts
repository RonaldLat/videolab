import { makeProject } from '@motion-canvas/core';
import intro from './scenes/intro?scene';
import outro from './scenes/outro?scene';
import habits_1_4 from './scenes/habits_1_4?scene';
import habits_5_8 from './scenes/habits_5_8?scene';
import camera from './scenes/camera?scene';
import cam2 from './scenes/cam2?scene';
import phases from './scenes/phases?scene';
import tutorial from './scenes/tutorial?scene';
import bible from './scenes/bible?scene';

export default makeProject({
  name: '8_habits',
  scenes: [bible,tutorial,phases,cam2, camera,intro, outro, habits_1_4, habits_5_8],
});
