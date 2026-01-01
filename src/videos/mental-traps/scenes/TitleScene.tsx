// FILE: src/videos/mental-traps/scenes/TitleScene.tsx
//
// CONCEPT: Video-specific title scene
// WHY: Each video has unique content but uses shared components
// HOW: Import shared components and compose them with video content
//
// This scene introduces the main topic of your video.
// It's the "hook" that tells viewers what they're about to learn.
import { makeScene2D, Rect, Layout } from '@motion-canvas/2d';
import { all, createRef, waitFor } from '@motion-canvas/core';
import { StyledText } from '../../../shared/components/Text';
import { Card } from '../../../shared/components/Card';
import { defaultTheme } from '../../../shared/themes/defaultTheme';
import { slideInFromBottom } from '../../../shared/animations/commonAnimations';

export default makeScene2D(function* (view) {
  const titleCard = createRef<Rect>();
  const subtitle = createRef<Layout>();

  view.fill(defaultTheme.colors.background);

  view.add(
    <>
      {/* Main title card with attention-grabbing message */}
      <Card
        ref={titleCard}
        width={1200}
        y={-100}
        opacity={0}
        glowColor={defaultTheme.colors.danger} // Red glow for urgency
      >
        <StyledText
          variant="heading"
          text="Your Brain is Lying to You"
          fill={defaultTheme.colors.danger}
        />
      </Card>

      {/* Subtitle explaining what the video covers */}
      <Layout ref={subtitle} y={200} opacity={0}>
        <StyledText
          variant="body"
          text="10 Mental Traps Controlling Your Thinking"
          fill={defaultTheme.colors.textDim}
        />
      </Layout>
    </>
  );

  // CONCEPT: all() - Run multiple animations simultaneously
  // WHY: Creates more dynamic, professional-looking motion
  // Without all(), animations would run one after another (sequential)
  // With all(), they run together (parallel)

  // Staggered entrance:
  // - Title slides in immediately
  // - Subtitle starts sliding in 0.3 seconds later
  yield* slideInFromBottom(titleCard(), 80, 1.0);

  yield* waitFor(0.3);

  yield* slideInFromBottom(subtitle(), 60, 0.8);

  // Hold for viewers to read
  yield* waitFor(3);

  // Clean fade out
  yield* all(
    titleCard().opacity(0, 0.6),
    subtitle().opacity(0, 0.6)
  );
});

// CUSTOMIZATION IDEAS:
// - Change text colors to match your video topic
// - Adjust y positions to change vertical spacing
// - Try different glowColor values for different moods
// - Modify waitFor(3) to change how long title stays on screen
