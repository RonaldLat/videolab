import { makeScene2D } from '@motion-canvas/2d';
import { createRef, all } from '@motion-canvas/core';
import { Txt } from '@motion-canvas/2d';
import { waitFor } from '@motion-canvas/core/lib/flow';

export default makeScene2D(function* (view) {
  // Fill the entire view background
  view.fill('#111111');

  // Title text
  const title = createRef<Txt>();
  view.add(
    <Txt
      ref={title}
      x={0}
      y={0}
      fontSize={120}
      fill="#ffffff"
      fontFamily="Arial"
      textAlign="center"
    />
  );

  title().text('My YouTube Title');

  title().opacity(0);
  title().scale(0.8);

  yield* all(
    title().opacity(1, 1),
    title().scale(1, 1)
  );

  yield* waitFor(1.5);
  yield* title().opacity(0, 1);
});
