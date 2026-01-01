import { makeScene2D, Txt, Rect } from '@motion-canvas/2d';
import { createRef, all } from '@motion-canvas/core';
import { waitFor } from '@motion-canvas/core/lib/flow';

export default makeScene2D(function* (view) {
  /**
   * BACKGROUND
   * Full-screen rect used as animated background
   */
  const bg = new Rect({
    width: view.width(),
    height: view.height(),
    fill: '#0f172a', // dark blue/black
  });
  view.add(bg);

  /**
   * TITLE
   */
  const title = createRef<Txt>();
  view.add(
    <Txt
      ref={title}
      fontSize={120}
      fill="#ffffff"
      textAlign="center"
      fontFamily="Inter"
    />
  );

  title().text('TURN THE PAGE');

  // Center manually (Motion Canvas has no verticalAlign)
  title().position(view.width() / 2, view.height() / 2);

  // Initial state
  title().opacity(0);
  title().scale(0.9);

  /**
   * INTRO ANIMATION
   */
  yield* all(
    bg.fill('#1e293b', 2),     // background color shift
    title().opacity(1, 1),
    title().scale(1, 1),
  );

  yield* waitFor(1.5);

  /**
   * OUTRO
   */
  yield* all(
    bg.fill('#020617', 1),
    title().opacity(0, 1),
    title().scale(1.05, 1),
  );
});
