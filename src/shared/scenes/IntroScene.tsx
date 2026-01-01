// FILE: src/shared/scenes/IntroScene.tsx
//
// CONCEPT: Shared intro scene for all videos
// WHY: Brand consistency across all content
// HOW: A scene that can be imported into any video
//
// SCENE CONCEPT: Think of scenes like slides in a presentation.
// Each scene is a separate composition that plays in sequence.
// This intro will play at the start of EVERY video.

import { makeScene2D } from '@motion-canvas/2d';
import { Circle, Layout } from '@motion-canvas/2d';
import { createRef, waitFor } from '@motion-canvas/core';
import { StyledText } from '../components/Text';
import { defaultTheme } from '../themes/defaultTheme';
import { scaleBounce } from '../animations/commonAnimations';

export default makeScene2D(function* (view) {
  // CONCEPT: createRef() - Creates a reference to access the node later
  // WHY: We need to animate these elements, so we need to "grab" them
  // Think of it like giving the element a name so we can control it
  const logo = createRef<Circle>();
  const title = createRef<Layout>();

  // Set the scene background
  view.fill(defaultTheme.colors.background);

  // CONCEPT: JSX in Motion Canvas describes the scene structure
  // WHY: Declarative structure is easier to understand than imperative code
  // This is just like React - you describe WHAT you want, not HOW to build it
  view.add(
    <>
      {/* Simple logo - replace with your actual logo/brand element */}
      <Circle
        ref={logo}
        size={200}
        fill={defaultTheme.colors.primary}
        opacity={0}  // Start invisible
      />
      
      {/* Channel name */}
      <Layout ref={title} y={200} opacity={0}>
        <StyledText
          variant="heading"
          text="YOUR CHANNEL NAME"
          fill={defaultTheme.colors.text}
        />
      </Layout>
    </>
  );

  // ANIMATION SEQUENCE
  // yield* means "wait for this to complete before moving on"
  
  // Animate logo first
  yield* scaleBounce(logo(), 1.0);
  
  // Small pause for impact
  yield* waitFor(0.3);
  
  // Then animate title
  yield* scaleBounce(title(), 1.0);
  
  // Hold the full intro for viewers to read
  yield* waitFor(1.5);

  // Fade out before next scene
  yield* logo().opacity(0, 0.6);
  yield* title().opacity(0, 0.6);
  
  // Scene ends, next scene begins automatically
});

// PRO TIP: To customize this intro:
// 1. Change "YOUR CHANNEL NAME" to your actual name
// 2. Replace Circle with your logo (use Img component for images)
// 3. Adjust waitFor() durations to change pacing
// 4. Try different animations from commonAnimations.ts
