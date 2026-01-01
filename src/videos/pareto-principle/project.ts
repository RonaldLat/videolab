import {makeProject} from '@motion-canvas/core';
import Hook from './scenes/Hook?scene';
import History from './scenes/History?scene';
import Examples from './scenes/Examples?scene';
import Explanation from './scenes/Explanation?scene';
import Outro from './scenes/Outro?scene';

export default makeProject({
  name: 'pareto_principle',
  scenes: [Hook, History, Examples, Explanation, Outro],
});
