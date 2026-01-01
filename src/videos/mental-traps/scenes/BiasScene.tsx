// FILE: src/videos/mental-traps/scenes/BiasScene.tsx
//
// CONCEPT: Template for individual bias scenes
// WHY: Each bias follows same structure but different content
// HOW: Copy this file for each bias, just change the text content
//
// STRUCTURE: Number → Name → Trap → Example → Fix
// This pattern creates a predictable, easy-to-follow flow for viewers.
import { makeScene2D, Rect, Layout } from '@motion-canvas/2d';
import { all, createRef, waitFor, sequence } from '@motion-canvas/core';
import { StyledText } from '../../../shared/components/Text';
import { Card } from '../../../shared/components/Card';
import { defaultTheme } from '../../../shared/themes/defaultTheme';
import { slideInFromBottom, pulse } from '../../../shared/animations/commonAnimations';

export default makeScene2D(function* (view) {
  // Create references for all animated elements
  const numberBadge = createRef<Rect>();
  const biasName = createRef<Layout>();
  const trapCard = createRef<Rect>();
  const exampleCard = createRef<Rect>();
  const fixCard = createRef<Rect>();

  view.fill(defaultTheme.colors.background);

  view.add(
    <>
      {/* Number Badge - shows which bias this is (1-10) */}
      <Rect
        ref={numberBadge}
        x={-800} // Left side of screen
        y={-400} // Top of screen
        width={100}
        height={100}
        fill={defaultTheme.colors.primary}
        radius={50} // Makes it circular
        opacity={0}
      >
        <StyledText variant="heading" text="1" fontSize={56} />
      </Rect>

      {/* Bias Name - the official term */}
      <Layout ref={biasName} y={-400} opacity={0}>
        <StyledText
          variant="heading"
          text="Confirmation Bias"
          fill={defaultTheme.colors.accent}
        />
      </Layout>

      {/* The Trap - what the bias does to you */}
      <Card
        ref={trapCard}
        width={1000}
        y={-150}
        opacity={0}
        glowColor={defaultTheme.colors.danger}
      >
        <StyledText
          variant="caption"
          text="THE TRAP"
          fill={defaultTheme.colors.danger}
          fontSize={28}
        />
        <StyledText
          variant="body"
          text="You see what supports your belief and ignore what doesn't."
          fontSize={36}
        />
      </Card>

      {/* Example - concrete scenario */}
      <Card
        ref={exampleCard}
        width={1000}
        y={100}
        opacity={0}
        glowColor={defaultTheme.colors.warning}
      >
        <StyledText
          variant="caption"
          text="EXAMPLE"
          fill={defaultTheme.colors.warning}
          fontSize={28}
        />
        <StyledText
          variant="body"
          text="You read news that agrees with your views and skip the rest."
          fontSize={36}
        />
      </Card>

      {/* The Fix - how to overcome it */}
      <Card
        ref={fixCard}
        width={1000}
        y={350}
        opacity={0}
        glowColor={defaultTheme.colors.success}
      >
        <StyledText
          variant="caption"
          text="THE FIX"
          fill={defaultTheme.colors.success}
          fontSize={28}
        />
        <StyledText
          variant="body"
          text="Look for proof you're wrong, not just proof you're right."
          fontSize={36}
        />
      </Card>
    </>
  );

  // ANIMATION SEQUENCE

  // 1. Number badge slides in
  yield* slideInFromBottom(numberBadge(), 40, 0.6);

  // 2. Bias name slides in shortly after (staggered)
  yield* waitFor(0.2);
  yield* slideInFromBottom(biasName(), 40, 0.6);

  yield* waitFor(0.5);

  // 3. Cards appear one after another with nice cascading effect
  yield* sequence(
    0.3, // Delay between each card starting
    slideInFromBottom(trapCard(), 60, 0.8),
    slideInFromBottom(exampleCard(), 60, 0.8),
    slideInFromBottom(fixCard(), 60, 0.8)
  );

  // 4. Pulse the fix card to emphasize the solution
  yield* waitFor(0.5);
  yield* pulse(fixCard());

  // Hold for viewers to read everything
  yield* waitFor(3);

  // Clean exit - fade everything out
  yield* all(
    numberBadge().opacity(0, 0.4),
    biasName().opacity(0, 0.4),
    trapCard().opacity(0, 0.4),
    exampleCard().opacity(0, 0.4),
    fixCard().opacity(0, 0.4)
  );
});

// HOW TO CREATE MORE BIAS SCENES:
// 1. Copy this file → BiasScene2.tsx, BiasScene3.tsx, etc.
// 2. Change only these text values:
// - Number badge text: "1" → "2"
// - Bias name: "Confirmation Bias" → "Dunning-Kruger Effect"
// - Trap text, Example text, Fix text
// 3. Import in project.ts
// 4. That's it! Everything else stays the same.
