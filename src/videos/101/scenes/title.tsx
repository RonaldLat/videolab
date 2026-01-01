import { makeScene2D, Txt, Rect } from '@motion-canvas/2d';
import { createRef, all, easeOutCubic, easeInOutCubic } from '@motion-canvas/core';
import { waitFor } from '@motion-canvas/core/lib/flow';

export default makeScene2D(function* (view) {
  /**
   * BACKGROUND
   */
  const bg = new Rect({
    width: view.width(),
    height: view.height(),
    fill: '#020617',
  });
  view.add(bg);

  /**
   * REVEAL MASK (CLIPPING RECT)
   */
  const mask = createRef<Rect>();

  view.add(
    <Rect
      ref={mask}
      width={0}                 // starts hidden
      height={160}
      clip                      // 🔑 enables masking
      radius={12}
    >
      <Txt
        fontSize={120}
        fill="white"
        textAlign="center"
        fontFamily="Inter"
      >
        TURN THE PAGE
      </Txt>
    </Rect>
  );

  // Center mask
  mask().position(view.width() / 2, view.height() / 2);

  /**
   * INTRO SEQUENCE
   */
  yield* all(
    bg.fill('#0f172a', 2, easeInOutCubic),

    // Text reveal
    mask().width(1100, 1.2, easeOutCubic),
  );

  yield* waitFor(1.5);

  /**
   * OUTRO
   */
  yield* all(
    mask().width(0, 0.8, easeInOutCubic),
    bg.fill('#020617', 1),
  );
});
