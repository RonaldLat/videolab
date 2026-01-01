/**
 * SCENE 4: CLOSING MESSAGE
 * 
 * Final call-to-action for the viewer.
 * 
 * KEY CONCEPTS:
 * - Simple fade in animation
 * - Call to action messaging
 * - Clean exit
 */

import { makeScene2D, Txt } from '@motion-canvas/2d';
import {
  all,
  createRef,
  waitFor,
  easeOutCubic,
  easeOutBack,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const colors = {
    background: '#0a0e27',
    primary: '#6366f1',
  };

  view.fill(colors.background);

  /**
   * Create closing message
   */
  const closingText = createRef<Txt>();
  const subText = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={closingText}
        text="Start with one habit today"
        fontSize={70}
        fontWeight={700}
        fill={colors.primary}
        y={-50}
        opacity={0}
        scale={0.9}
      />
      
      <Txt
        ref={subText}
        text="Small steps lead to big changes"
        fontSize={40}
        fontWeight={400}
        fill="#94a3b8"
        y={50}
        opacity={0}
      />
    </>
  );

  /**
   * ANIMATION: Simple fade in
   */
  yield* all(
    closingText().opacity(1, 1, easeOutCubic),
    closingText().scale(1, 1, easeOutBack),
  );

  yield* waitFor(0.5);

  yield* subText().opacity(1, 0.8, easeOutCubic);

  // Hold the message
  yield* waitFor(3);

  // Fade out
  yield* all(
    closingText().opacity(0, 1),
    subText().opacity(0, 1),
  );

  yield* waitFor(0.5);
});

/**
 * WHAT YOU LEARNED:
 * 
 * This scene reinforces:
 * - Basic fade in/out
 * - Text positioning
 * - Sequential reveals
 * - Holding frames for impact
 * 
 * CLOSING SCENES:
 * - Keep them simple
 * - Clear call to action
 * - Give time to read
 * - Clean fade out
 */
