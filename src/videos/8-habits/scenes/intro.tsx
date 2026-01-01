/**
 * SCENE 1: TITLE SCREEN
 * 
 * Introduction to the video with main title and subtitle.
 * 
 * KEY CONCEPTS:
 * - Creating basic shapes (Circle, Txt)
 * - Using createRef to control elements
 * - Parallel animations with all()
 * - Easing functions for natural movement
 * - waitFor() for timing
 */

import { makeScene2D, Circle, Txt } from '@motion-canvas/2d';
import {
  all,
  createRef,
  waitFor,
  easeOutCubic,
  easeOutBack,
  easeInOutCubic,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  // Color palette for consistency
  const colors = {
    background: '#0a0e27',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#ec4899',
    text: '#f8fafc',
  };

  // Set background color
  view.fill(colors.background);

  /**
   * STEP 1: Create references
   * References are "handles" that let us control elements after creation
   */
  const mainTitle = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const decorCircle1 = createRef<Circle>();
  const decorCircle2 = createRef<Circle>();
  const decorCircle3 = createRef<Circle>();

  /**
   * STEP 2: Add elements to the scene
   * Elements start invisible or off-screen, ready to animate in
   */
  view.add(
    <>
      {/* Decorative circles for visual interest */}
      <Circle
        ref={decorCircle1}
        x={-700}
        y={-400}
        width={300}
        height={300}
        fill={colors.primary}
        opacity={0}
      />
      <Circle
        ref={decorCircle2}
        x={600}
        y={300}
        width={400}
        height={400}
        fill={colors.secondary}
        opacity={0}
      />
      <Circle
        ref={decorCircle3}
        x={0}
        y={0}
        width={200}
        height={200}
        fill={colors.accent}
        opacity={0}
      />

      {/* Main title - starts small and invisible */}
      <Txt
        ref={mainTitle}
        text="8 Habits of"
        fontSize={120}
        fontWeight={900}
        fill={colors.text}
        y={-100}
        opacity={0}
        scale={0.5}
      />

      {/* Subtitle */}
      <Txt
        ref={subtitle}
        text="Highly Productive People"
        fontSize={80}
        fontWeight={700}
        fill={colors.primary}
        y={50}
        opacity={0}
        scale={0.5}
      />
    </>
  );

  /**
   * STEP 3: Animation sequence
   * 
   * We use yield* to play animations and wait for them to complete
   */

  // Fade in decorative circles - all at the same time
  yield* all(
    decorCircle1().opacity(0.15, 1, easeOutCubic),
    decorCircle2().opacity(0.1, 1, easeOutCubic),
    decorCircle3().opacity(0.2, 1.2, easeOutCubic),
  );

  // Small pause for dramatic effect
  yield* waitFor(0.3);

  // Main title fades in and grows
  // Using all() makes both animations happen simultaneously
  yield* all(
    mainTitle().opacity(1, 0.8, easeOutCubic),
    mainTitle().scale(1, 0.8, easeOutBack),
  );

  // Subtitle comes in shortly after
  yield* all(
    subtitle().opacity(1, 0.8, easeOutCubic),
    subtitle().scale(1, 0.8, easeOutBack),
  );

  // Let viewer read the title
  yield* waitFor(1.5);

  // Add subtle pulse for emphasis
  yield* mainTitle().scale(1.05, 0.4, easeInOutCubic);
  yield* mainTitle().scale(1, 0.4, easeInOutCubic);

  // Hold before transitioning to next scene
  yield* waitFor(1);
});

/**
 * WHAT YOU LEARNED:
 * 
 * 1. createRef<Type>() - Creates a reference to control an element
 * 2. view.add() - Adds elements to the scene
 * 3. yield* - Plays an animation and waits for completion
 * 4. all() - Runs multiple animations at the same time
 * 5. waitFor() - Pauses the animation for timing
 * 6. Easing functions - Control how animations feel:
 *    - easeOutCubic: Smooth slowdown
 *    - easeOutBack: Overshoot then settle
 *    - easeInOutCubic: Smooth both ends
 * 
 * PROPERTIES ANIMATED:
 * - opacity: 0 (invisible) to 1 (visible)
 * - scale: Size multiplier (0.5 = half size, 1 = normal, 2 = double)
 * 
 * TRY MODIFYING:
 * - Change the colors
 * - Adjust animation durations
 * - Try different easing functions
 * - Change text content
 */
