/**
 * SCENE 3: HABITS 5-8
 * 
 * Displays the last four habits with a slide-in transition.
 * 
 * KEY CONCEPTS:
 * - Slide-in animations
 * - Sequential timing
 * - Reusing patterns from previous scene
 */

import { makeScene2D, Rect, Circle, Txt, Layout } from '@motion-canvas/2d';
import {
  all,
  createRefArray,
  waitFor,
  easeOutCubic,
  easeOutBack,
  easeOutElastic,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const colors = {
    background: '#0a0e27',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#ec4899',
    success: '#10b981',
    text: '#f8fafc',
    textDim: '#94a3b8',
    cardBg: '#1e293b',
  };

  view.fill(colors.background);

  const cards = createRefArray<Layout>();
  const icons = createRefArray<Circle>();

  // Habits 5-8
  const habits = [
    {
      number: '5',
      title: 'Set a timeline',
      description: 'Focus on what needs doing',
      color: colors.primary,
    },
    {
      number: '6',
      title: 'Create your flow',
      description: 'Design an inspiring space',
      color: colors.secondary,
    },
    {
      number: '7',
      title: 'Use time pockets',
      description: 'Make the best of every minute',
      color: colors.accent,
    },
    {
      number: '8',
      title: 'Automate',
      description: 'Use technology wherever you can',
      color: colors.success,
    },
  ];

  /**
   * Create cards starting off-screen to the right
   * Notice we add 1500 to x position to place them off-screen
   */
  for (let i = 0; i < 4; i++) {
    const habit = habits[i];
    const xPos = (i % 2) * 500 - 250;
    const yPos = Math.floor(i / 2) * 280 - 140;

    view.add(
      <Layout
        ref={cards}
        x={xPos + 1500} // Start off-screen right
        y={yPos}
        opacity={0}
        scale={0.8}
      >
        <Rect
          width={450}
          height={240}
          fill={colors.cardBg}
          radius={20}
          shadowBlur={30}
          shadowColor="rgba(0,0,0,0.5)"
        >
          <Circle
            ref={icons}
            x={-160}
            y={-80}
            width={80}
            height={80}
            fill={habit.color}
          >
            <Txt
              text={habit.number}
              fontSize={45}
              fontWeight={900}
              fill={colors.text}
            />
          </Circle>

          <Txt
            text={habit.title}
            fontSize={32}
            fontWeight={700}
            fill={colors.text}
            y={-30}
            textAlign="center"
          />

          <Txt
            text={habit.description}
            fontSize={22}
            fill={colors.textDim}
            y={30}
            textAlign="center"
          />
        </Rect>
      </Layout>
    );
  }

  /**
   * ANIMATION: Slide in from right
   * Each card slides in one at a time with a small delay
   * 
   * NOTE: createRefArray returns an array, access as cards[0] not cards[0]()
   */

  // Card 0 (habit 5)
  yield* all(
    cards[0].position.x(-250, 0.8, easeOutCubic),
    cards[0].opacity(1, 0.8),
    cards[0].scale(1, 0.8, easeOutBack),
  );

  yield* waitFor(0.15);

  // Card 1 (habit 6)
  yield* all(
    cards[1].position.x(250, 0.8, easeOutCubic),
    cards[1].opacity(1, 0.8),
    cards[1].scale(1, 0.8, easeOutBack),
  );

  yield* waitFor(0.15);

  // Card 2 (habit 7)
  yield* all(
    cards[2].position.x(-250, 0.8, easeOutCubic),
    cards[2].opacity(1, 0.8),
    cards[2].scale(1, 0.8, easeOutBack),
  );

  yield* waitFor(0.15);

  // Card 3 (habit 8)
  yield* all(
    cards[3].position.x(250, 0.8, easeOutCubic),
    cards[3].opacity(1, 0.8),
    cards[3].scale(1, 0.8, easeOutBack),
  );

  // Let viewer read
  yield* waitFor(3);

  /**
   * Pulse effect on each card
   */
  for (let i = 0; i < 4; i++) {
    yield* all(
      cards[i].scale(1.05, 0.25, easeOutCubic),
      icons[i].scale(1.15, 0.25, easeOutElastic),
    );
    yield* all(
      cards[i].scale(1, 0.25, easeOutCubic),
      icons[i].scale(1, 0.25, easeOutCubic),
    );
    yield* waitFor(0.1);
  }

  yield* waitFor(1.5);
});

/**
 * WHAT YOU LEARNED:
 * 
 * 1. Slide-in transitions - Start elements off-screen
 * 2. position.x() - Animate horizontal position
 * 3. Sequential animations - One after another with delays
 * 4. Combining movement, fade, and scale together
 * 5. createRefArray access - Use cards[i] not cards[i]()
 * 
 * SLIDE-IN TECHNIQUE:
 * - Start: x position + 1500 (off-screen right)
 * - End: x position normal (on-screen)
 * - Combine with opacity and scale for smoothness
 * 
 * IMPORTANT NOTE:
 * createRefArray() returns a special array that can be used
 * directly as a ref. Access elements like normal array: cards[0]
 * 
 * TRY THIS:
 * - Change slide-in direction (use negative values)
 * - Adjust timing between cards
 * - Try sliding from top/bottom (use position.y)
 */
