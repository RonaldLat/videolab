import {makeScene2D, Node, Img, Rect, Txt, Circle} from '@motion-canvas/2d';

import {
  all,
  chain,
  waitFor,
  createRef,
  easeInOutCubic,
  easeOutBack,
  easeInSine,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  // Wrapper for "camera" effects (pan + zoom)
  const stage = createRef<Node>();

  // Refs for key elements
  const number = createRef<Txt>();
  const title = createRef<Txt>();
  const weakImg = createRef<Img>();
  const strongImg = createRef<Img>();
  const weakLabel = createRef<Txt>();
  const strongLabel = createRef<Txt>();
  const yesStamp1 = createRef<Txt>();
  const yesStamp2 = createRef<Txt>();
  const noShield = createRef<Circle>();
  const noText = createRef<Txt>();

  view.add(
    <Node ref={stage} cache>
      {/* Background */}
      <Rect width={1920} height={1080} fill="#0f0f1a" />

      {/* Big number "1." */}
      <Txt
        ref={number}
        text="1."
        fontFamily="Impact"
        fontSize={300}
        fill="#ff4444"
        x={-800}
        opacity={0}
      />

      {/* Main title */}
      <Txt
        ref={title}
        text='Afraid to say "NO."'
        fontFamily="Impact"
        fontSize={100}
        fill="#ffffff"
        y={-250}
        opacity={0}
      />

      {/* Weak man - left side */}
      <Img
        ref={weakImg}
        src="https://www.shutterstock.com/image-photo/young-man-looking-uncertain-hesitant-260nw-2254150839.jpg"
        width={500}
        height={700}
        x={-500}
        y={200}
        opacity={0}
        scale={0.9}
        smoothing={true}
      />

      <Txt
        ref={weakLabel}
        text="WEAK"
        fontFamily="Impact"
        fontSize={80}
        fill="#ff6666"
        x={-500}
        y={-100}
        opacity={0}
      />

      {/* "YES" stamps overwhelming the weak side */}
      <Txt
        ref={yesStamp1}
        text="YES"
        fontFamily="Impact"
        fontSize={120}
        fill="#ff0000"
        rotation={-20}
        x={-600}
        y={100}
        opacity={0}
      />

      <Txt
        ref={yesStamp2}
        text="YES"
        fontFamily="Impact"
        fontSize={150}
        fill="#cc0000"
        rotation={20}
        x={-400}
        y={300}
        opacity={0}
      />

      {/* Strong man - right side (starts hidden) */}
      <Img
        ref={strongImg}
        src="https://www.shutterstock.com/image-photo/confident-businessman-saying-no-hand-260nw-2289450493.jpg"
        width={550}
        height={700}
        x={800}  // Start off-screen right
        y={200}
        opacity={0}
        scale={0.9}
        smoothing={true}
      />

      <Txt
        ref={strongLabel}
        text="STRONG"
        fontFamily="Impact"
        fontSize={80}
        fill="#44ff44"
        x={500}
        y={-100}
        opacity={0}
      />

      {/* Green "NO" shield */}
      <Circle
        ref={noShield}
        size={300}
        fill="#008800"
        x={500}
        y={200}
        opacity={0}
        scale={0}
      />

      <Txt
        ref={noText}
        text="NO"
        fontFamily="Impact"
        fontSize={140}
        fill="#ffffff"
        x={500}
        y={200}
        opacity={0}
      />
    </Node>
  );

  // === Animation Sequence ===

  // 1. Number and title reveal
  yield* all(
    number().opacity(1, 0.8),
    number().x(-600, 1, easeOutBack),
  );

  yield* title().opacity(1, 0.8);

  yield* waitFor(0.5);

  // 2. Weak side appears with overwhelming "YES" stamps
  yield* all(
    weakImg().opacity(1, 0.8, easeInOutCubic),
    weakLabel().opacity(1, 0.6),
  );

  yield* chain(
    yesStamp1().opacity(0.8, 0.4),
    yesStamp2().opacity(0.7, 0.4),
  );

  yield* waitFor(1.5);  // Let viewer feel the pressure

  // 3. Pan right (move stage left) to reveal strong side
  yield* stage().x(-600, 1.5, easeInOutCubic);

  // 4. Strong side reveal
  yield* all(
    strongImg().opacity(1, 0.8),
    strongImg().x(500, 0.8, easeInOutCubic),
    strongLabel().opacity(1, 0.6),
  );

  // 5. "NO" shield dramatic pop-in
  yield* all(
    noShield().scale(1, 0.6, easeOutBack),
    noShield().opacity(0.9, 0.6),
    noText().opacity(1, 0.6),
  );

  // 6. Quick pulse on "NO" for emphasis
  yield* noShield().scale(1.15, 0.3).to(1, 0.3);

  // 7. Hold for voiceover end
  yield* waitFor(4);

  // 8. Fade out entire scene
  yield* all(
    stage().opacity(0, 1),
    stage().x(0, 1),     // Reset position
    stage().scale(1, 1), // In case we zoom later
  );
});
