import { makeProject } from '@motion-canvas/core';
import title from './scenes/title?scene';
import intro from './scenes/intro?scene';
import intro2 from './scenes/intro2?scene';
import scene0 from './scenes/scene0?scene';
import consistency from './scenes/consistency?scene';
import play from './scenes/play?scene';

export default makeProject({
  name: 'pareto_principle',
  scenes: [play, title, intro, scene0, intro2, consistency],
});
