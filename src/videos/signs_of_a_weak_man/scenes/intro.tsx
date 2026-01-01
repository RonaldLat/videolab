import {makeScene2D, Node, Img, Rect, Txt, Line} from '@motion-canvas/2d';

import {all, chain, waitFor, createRef, easeInOutCubic} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  // Wrapper for "camera" effect (scale = zoom)
  const stage = createRef<Node>();

  // Individual refs for animation
  const weakImg = createRef<Img>();
  const strongImg = createRef<Img>();
  const title1 = createRef<Txt>();
  const title2 = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const glowLine = createRef<Line>();

  // Add wrapper to view
  view.add(
    <Node ref={stage} cache>
      {/* Dark full-screen background */}
      <Rect width={1920} height={1080} fill="#0f0f1a" />

      {/* Weak man - left */}
      <Img
        ref={weakImg}
        src="https://www.shutterstock.com/image-photo/man-poor-posture-on-light-260nw-2492039755.jpg"
        width={600}
        height={800}
        x={-600}
        opacity={0}
        scale={0.8}
        smoothing={true}
      />

      {/* Strong man - right */}
      <Img
        ref={strongImg}
        src="https://thumbs.dreamstime.com/b/muscular-man-standing-arms-crossed-gym-wearing-smartwatch-near-weight-rack-grid-windows-strength-power-fitness-training-384999625.jpg"
        width={600}
        height={800}
        x={600}
        opacity={0}
        scale={0.8}
        smoothing={true}
      />

      {/* Titles */}
      <Txt
        ref={title1}
        text="12 BRUTAL SIGNS"
        fontFamily="Impact"
        fontSize={120}
        fill="#ff4444"
        y={-200}
        opacity={0}
      />

      <Txt
        ref={title2}
        text="OF A WEAK MAN"
        fontFamily="Impact"
        fontSize={100}
        fill="#ffffff"
        y={-50}
        opacity={0}
      />

      <Txt
        ref={subtitle}
        text="Most Men Have At Least 5..."
        fontFamily="Montserrat"
        fontSize={60}
        fill="#aaaaaa"
        y={100}
        opacity={0}
      />

      {/* Red glow line */}
      <Line
        ref={glowLine}
        points={[[-800, 0], [800, 0]]}
        stroke="#ff4444"
        lineWidth={8}
        opacity={0}
        y={200}
      />
    </Node>
  );

  // Animation sequence
  yield* waitFor(0.5);

  // Fade/slide in images
  yield* all(
    weakImg().opacity(1, 1, easeInOutCubic),
    weakImg().x(-400, 1, easeInOutCubic),
    strongImg().opacity(1, 1, easeInOutCubic),
    strongImg().x(400, 1, easeInOutCubic),
  );

  // "Camera" zoom in (scale the entire stage)
  yield* stage().scale(1.3, 2, easeInOutCubic);

  // Reveal titles and line
  yield* chain(
    title1().opacity(1, 0.8),
    title2().opacity(1, 0.8),
    subtitle().opacity(1, 0.8),
    glowLine().opacity(0.8, 0.6),
  );

  // Pulse the glow line
  yield* glowLine().lineWidth(12, 0.5).to(8, 0.5);

  // Hold for voiceover
  yield* waitFor(8);

  // Fade out scene and reset "camera"
  yield* all(
    stage().opacity(0, 1),
    stage().scale(1, 1), // Reset zoom
  );
});
