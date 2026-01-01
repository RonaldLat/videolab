/**
 * SCENE 2: HABITS 1-4
 * 
 * Displays the first four habits in a card layout.
 * 
 * KEY CONCEPTS:
 * - Layout system for organizing elements
 * - Working with arrays of elements
 * - Staggered animations with chain()
 * - createRefArray for multiple refs
 */

import { makeScene2D, Rect, Circle, Txt, Layout } from '@motion-canvas/2d';
import {
  all,
  chain,
  createRef,
  createRefArray,
  waitFor,
  easeOutCubic,
  easeOutBack,
  easeOutElastic,
  sequence,
  waitUntil
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  // Colors
  const colors = {
    background: '#0a0e27',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#ec4899',
    text: '#f8fafc',
    textDim: '#94a3b8',
    cardBg: '#1e293b',
  };

  view.fill(colors.background);

  /**
   * CONCEPT: createRefArray
   * When you have multiple similar elements, use createRefArray
   * instead of creating individual refs
   */
  const cards = createRefArray<Layout>();
  const icons = createRefArray<Circle>();

  // Habit data
  const habits = [
    {
      number: '1',
      title: 'Remove the unimportant',
      description: 'Focus on what truly matters',
      color: colors.primary,
    },
    {
      number: '2',
      title: 'Work on the 80/20',
      description: '20% tasks that make most impact',
      color: colors.secondary,
    },
    {
      number: '3',
      title: 'Take strategic breaks',
      description: 'Rejuvenate for the road ahead',
      color: colors.accent,
    },
    {
      number: '4',
      title: 'Remove distractions',
      description: 'Eliminate productivity killers',
      color: colors.primary,
    },
  ];

  /**
   * CONCEPT: Dynamic element creation
   * We loop through our data and create elements programmatically
   */
  for (let i = 0; i < 4; i++) {
    const habit = habits[i];
    
    // Calculate position in 2x2 grid
    const xPos = (i % 2) * 500 - 250; // -250 or 250 (left or right column)
    const yPos = Math.floor(i / 2) * 280 - 140; // -140 or 140 (top or bottom row)

    view.add(
      <Layout
        ref={cards}
        x={xPos}
        y={yPos}
        opacity={0}
        scale={0.8}
      >
        {/* Card background */}
        <Rect
          width={450}
          height={240}
          fill={colors.cardBg}
          radius={20}
          shadowBlur={30}
          shadowColor="rgba(0,0,0,0.5)"
        >
          {/* Number badge circle */}
          <Circle
            ref={icons}
            x={-190}
            y={-85}
            width={60}
            height={60}
            fill={habit.color}
          >
            {/* Number inside circle */}
            <Txt
              text={habit.number}
              fontSize={40}
              fontWeight={900}
              fill={colors.text}
            />
          </Circle>

          {/* Habit title */}
          <Txt
            text={habit.title}
            fontSize={32}
            fontWeight={700}
            fill={colors.text}
            y={-30}
            textAlign="center"
          />

          {/* Description */}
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
   * ANIMATION SEQUENCE
   */

  /**
   * CONCEPT: sequence() for staggered animations
   * 
   * sequence() starts animations one after another with a CONSTANT DELAY.
   * Unlike chain(), it doesn't wait for the previous animation to finish.
   * 
   * Syntax: sequence(delay, ...animations)
   * - First parameter: delay in seconds between starts
   * - Rest: animations to run
   * 
   * IMPORTANT: createRefArray() returns an array, so access elements
   * directly: cards[0], cards[1], etc. (no double parentheses!)
   */
  yield* sequence(
    2.15, // Delay between each animation start
    cards[0].opacity(1, 0.5, easeOutCubic),
    cards[1].opacity(1, 0.5, easeOutCubic),
    cards[2].opacity(1, 0.5, easeOutCubic),
    cards[3].opacity(1, 0.5, easeOutCubic),
  );

  // Scale up at the same time as opacity
  yield* all(
    cards[0].scale(1, 0.6, easeOutBack),
    cards[1].scale(1, 0.6, easeOutBack),
    cards[2].scale(1, 0.6, easeOutBack),
    cards[3].scale(1, 0.6, easeOutBack),
  );

  // Let viewer read
  yield* waitFor(3);

  /**
   * CONCEPT: Emphasis animation
   * Make each card pulse to draw attention
   */
  for (let i = 0; i < 4; i++) {
    yield* all(
      // Card grows slightly
      cards[i].scale(1.05, 0.25, easeOutCubic),
      // Icon bounces
      icons[i].scale(1.15, 0.25, easeOutElastic),
    );
    
    // Return to normal
    yield* all(
      cards[i].scale(1, 0.25, easeOutCubic),
      icons[i].scale(1, 0.25, easeOutCubic),
    );
    
    yield* waitFor(0.1);
  }

  // Hold final frame
  yield* waitFor(1.5);
});

/**
 * WHAT YOU LEARNED:
 * 
 * 1. createRefArray() - Reference multiple similar elements
 *    IMPORTANT: Returns an array, access like cards[0] (not cards[0]())
 * 2. Layout component - Container for organizing elements
 * 3. sequence() - Start animations with constant delay between each
 *    - Different from chain() which waits for completion
 *    - Syntax: sequence(delay, anim1, anim2, anim3)
 * 4. Dynamic creation - Loop through data to create elements
 * 5. Grid positioning - Calculate positions mathematically
 * 6. Nested elements - Children inside parents (Circle in Rect)
 * 
 * SEQUENCE vs CHAIN:
 * - sequence(0.15, a, b, c): Start b 0.15s after a starts (overlap!)
 * - chain(a, b, c): Start b after a completes (no overlap)
 * 
 * CREATEREFARRAY USAGE:
 * - Declare: const items = createRefArray<Type>();
 * - Use in JSX: <Element ref={items} />
 * - Access: items[0] (NOT items[0]())
 * - It's an array that's also a ref receiver!
 * 
 * TRY THIS:
 * - Change the sequence delay (0.15)
 * - Try using chain() instead to see the difference
 * - Modify card sizes
 * - Change grid spacing (500, 280)
 */
