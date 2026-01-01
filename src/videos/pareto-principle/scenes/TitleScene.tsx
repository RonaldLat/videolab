import {makeScene2D} from '@motion-canvas/2d';
import {Txt} from '@motion-canvas/2d/lib/components';
import {createRef} from '@motion-canvas/core/lib/utils';
import {beginSlide, createSignal} from '@motion-canvas/core/lib/utils';

export default makeScene2D(function* (view) {
  const titleRef = createRef<Txt>();

  view.add(
    <Txt
      ref={titleRef}
      text="THE 80/20 RULE"
      fill={'#ffffff'}
      fontSize={100}
      fontWeight={900}
      opacity={0}
      y={30}
    />
  );

  // Animation: Fade in and slide up
  yield* titleRef().opacity(1, 0.6);
  yield* titleRef().y(0, 0.6);
  
  // Wait for the viewer to read it
  yield* beginSlide('Wait for click'); 
});
