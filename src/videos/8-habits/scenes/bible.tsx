import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt, Layout, Icon} from '@motion-canvas/2d/lib/components';
import {createRef} from '@motion-canvas/core/lib/utils';
import {all, waitFor} from '@motion-canvas/core/lib/flow';
import {beginScene} from '@motion-canvas/core/lib/utils';
import {easeInOutCubic} from '@motion-canvas/core/lib/tweening';

export default makeScene2D(function* (view) {
  const container = createRef<Rect>();
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const shield = createRef<Rect>(); // We'll use a Rect as a placeholder for a shield icon

  // Set the background
  view.add(
    <Rect
      width={'100%'}
      height={'100%'}
      fill={'#1a1a1a'} // Dark background for a premium feel
    />
  );

  // Add the Title UI
  view.add(
    <Layout y={-50} layout direction={'column'} alignItems={'center'} gap={40}>
      {/* Animated Shield Placeholder */}
      <Rect
        ref={shield}
        width={160}
        height={200}
        fill={'#e6a700'}
        radius={20}
        opacity={0}
        scale={0.5}
      />
      
      <Txt
        ref={title}
        text="PUTTING ON THE"
        fill={'#ffffff'}
        fontFamily={'Inter'}
        fontWeight={800}
        fontSize={80}
        letterSpacing={4}
        opacity={0}
      />

      <Rect ref={container} height={120} fill={'#e6a700'} radius={10} padding={20} opacity={0}>
        <Txt
          ref={subtitle}
          text="ARMOR OF GOD"
          fill={'#1a1a1a'}
          fontFamily={'Inter'}
          fontWeight={900}
          fontSize={100}
        />
      </Rect>
    </Layout>
  );

  // --- Animation Sequence ---

  // 1. Shield Drops in
  yield* all(
    shield().opacity(1, 0.6, easeInOutCubic),
    shield().scale(1, 0.6, easeInOutCubic),
    shield().position.y(-100, 0.6).to(0, 0.4),
  );

  // 2. Title and Subtitle Fade/Slide
  yield* all(
    title().opacity(1, 0.8),
    title().position.y(0, 0.8),
  );

  yield* all(
    container().opacity(1, 0.5),
    container().width(800, 0.8, easeInOutCubic), // Animate the yellow box width
  );

  yield* waitFor(1);

  // 3. Subtle "Breathe" effect for the title
  yield* title().scale(1.05, 1).to(1, 1);

  yield* waitFor(2); // Hold for the voiceover
});
