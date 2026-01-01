import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt} from '@motion-canvas/2d/lib/components';
import {createRef} from '@motion-canvas/core/lib/utils';

export default makeScene2D(function* (view) {
  const button = createRef<Rect>();

  view.add(
    <Rect
      ref={button}
      width={600}
      height={150}
      fill={'#2ecc71'}
      radius={75}
      scale={0}
    >
      <Txt text="DOUBLE DOWN" fill={'#000'} fontWeight={900} />
    </Rect>
  );

  yield* button().scale(1, 0.8);
  // Pulse animation to draw the eye
  yield* button().scale(1.1, 0.4).to(1, 0.4);
});
