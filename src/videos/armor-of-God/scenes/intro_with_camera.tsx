// src/scenes/00-intro.tsx
// REUSABLE INTRO - Just change the text props!
import {makeScene2D, Txt, Rect, Circle, Camera} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';
import {colors} from '../styles/colors';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);

  // === CUSTOMIZABLE SECTION - CHANGE THESE ===
  const channelName = "Your Channel Name";
  const videoTitle = "Amazing Video Title";
  const subtitle = "Inspiring Content";
  // ============================================

  // Camera setup
  const camera = createRef<Camera>();
  
  // References
  const bgCircle1 = createRef<Circle>();
  const bgCircle2 = createRef<Circle>();
  const bgCircle3 = createRef<Circle>();
  const channelText = createRef<Txt>();
  const titleText = createRef<Txt>();
  const subtitleText = createRef<Txt>();
  const topBar = createRef<Rect>();
  const bottomBar = createRef<Rect>();

  view.add(
    <Camera ref={camera}>
      {/* Animated background circles */}
      <Circle
        ref={bgCircle1}
        size={400}
        fill={`${colors.primaryRed}20`}
        position={[-300, -200]}
        scale={0}
      />
      <Circle
        ref={bgCircle2}
        size={600}
        fill={`${colors.accentBlue}15`}
        position={[250, 150]}
        scale={0}
      />
      <Circle
        ref={bgCircle3}
        size={350}
        fill={`${colors.accentOrange}15`}
        position={[0, -250]}
        scale={0}
      />

      {/* Cinematic bars */}
      <Rect
        ref={topBar}
        width={1920}
        height={150}
        fill="#000000"
        y={-450}
        opacity={0}
      />
      <Rect
        ref={bottomBar}
        width={1920}
        height={150}
        fill="#000000"
        y={450}
        opacity={0}
      />

      {/* Text elements */}
      <Txt
        ref={channelText}
        text={channelName}
        fontSize={32}
        fontWeight={600}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={colors.accentBlue}
        y={-100}
        opacity={0}
        letterSpacing={4}
      />

      <Txt
        ref={titleText}
        text={videoTitle}
        fontSize={72}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={colors.textWhite}
        y={0}
        opacity={0}
        scale={0.8}
      />

      <Txt
        ref={subtitleText}
        text={subtitle}
        fontSize={36}
        fontFamily="Merriweather, Georgia, serif"
        fontStyle="italic"
        fill={colors.primaryRed}
        y={80}
        opacity={0}
      />
    </Camera>
  );

  // === ANIMATION SEQUENCE ===
  
  // 1. Camera starts zoomed in, zooms out
  camera().zoom(2);
  yield* camera().zoom(1, 1.2);

  // 2. Background circles animate in
  yield* all(
    bgCircle1().scale(1, 0.8),
    bgCircle2().scale(1, 0.8).wait(0.2),
    bgCircle3().scale(1, 0.8).wait(0.4),
  );

  // 3. Cinematic bars slide in
  yield* all(
    topBar().opacity(1, 0.4),
    bottomBar().opacity(1, 0.4),
  );

  // 4. Text appears with stagger
  yield* all(
    channelText().opacity(1, 0.6),
    titleText().opacity(1, 0.6).wait(0.2),
    titleText().scale(1, 0.6).wait(0.2),
    subtitleText().opacity(1, 0.6).wait(0.4),
  );

  // 5. Hold the frame
  yield* waitFor(2);

  // 6. Camera pans slightly for interest
  yield* camera().position([50, 0], 1);

  // 7. Everything fades out
  yield* all(
    camera().opacity(0, 0.8),
  );

  view.removeChildren();
});
