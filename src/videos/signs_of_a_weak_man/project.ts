import { makeProject } from '@motion-canvas/core';
import intro from './scenes/intro?scene';
import sign1 from './scenes/sign1?scene';
import sign2 from './scenes/sign2?scene';
import sign3 from './scenes/sign3?scene';
import sign4 from './scenes/sign4?scene';

export default makeProject({
  name: '12 Signs of a weak man',
  scenes: [intro, sign1, sign2, sign3, sign4],
});
