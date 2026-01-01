import {makeScene2D, Node, Img, Rect, Txt, Line, Circle} from '@motion-canvas/2d';

import {
  all,
  chain,
  waitFor,
  createRef,
  easeInOutCubic,
  easeOutElastic,
  easeInBack,
  linear,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const stage = createRef<Node>();

  const number = createRef<Txt>();
  const title = createRef<Txt>();
  const brainImg = createRef<Img>();
  const prohibitImg = createRef<Img>();
  const freeManImg = createRef<Img>();
  const chain1 = createRef<Line>();
  const chain2 = createRef<Line>();

  // 6 shatter particles
  const particles: ReturnType<typeof createRef<Circle>>[] = [];
  for (let i = 0; i < 6; i++) {
    particles.push(createRef<Circle>());
  }

  view.add(
    <Node ref={stage} cache>
      <Rect width={1920} height={1080} fill="#0f0f1a" />

      <Txt
        ref={number}
        text="2."
        fontFamily="Impact"
        fontSize={300}
        fill="#ff4444"
        x={-800}
        opacity={0}
      />

      <Txt
        ref={title}
        text='Addicted to porn.'
        fontFamily="Impact"
        fontSize={100}
        fill="#ffffff"
        y={-250}
        opacity={0}
      />

      {/* Chained brain - reliable URL */}
      <Img
        ref={brainImg}
        src="https://thumbs.dreamstime.com/b/human-brain-chained-to-heavy-anvil-concept-restraining-scientific-progressive-thought-training-mind-292956551.jpg"
        width={700}
        height={467}
        opacity={0}
        smoothing={true}
      />

      {/* Chains */}
      <Line
        ref={chain1}
        points={[[-350, -200], [350, 200]]}
        stroke="#aaaaaa"
        lineWidth={16}
        opacity={0}
        end={0}
      />

      <Line
        ref={chain2}
        points={[[-350, 200], [350, -200]]}
        stroke="#aaaaaa"
        lineWidth={16}
        opacity={0}
        end={0}
      />

      {/* No porn prohibition - simple vector */}
      <Img
        ref={prohibitImg}
        src="https://www.shutterstock.com/image-vector/no-porn-text-symbol-pornography-260nw-2065050095.jpg"
        width={500}
        height={400}
        y={200}
        opacity={0}
        scale={0}
        smoothing={true}
      />

      {/* Man breaking free - motivational silhouette */}
      <Img
        ref={freeManImg}
        src="https://thumbs.dreamstime.com/b/man-breaking-chains-sunset-silhouette-shows-triumph-over-adversity-symbolizing-freedom-liberation-dramatic-golden-light-debris-393371054.jpg"
        width={900}
        height={514}
        opacity={0}
        scale={0.9}
        smoothing={true}
      />

      {/* Shatter particles */}
      {particles.map((ref, i) => (
        <Circle
          ref={ref}
          size={30 + i * 15}
          fill="#ff6666"
          opacity={0}
        />
      ))}
    </Node>
  );

  // Animation Sequence
  yield* all(
    number().opacity(1, 0.8),
    number().x(-600, 1, easeOutElastic),
  );

  yield* title().opacity(1, 0.8);
  yield* waitFor(0.5);

  // Weak: Brain + chains
  yield* brainImg().opacity(1, 1);

  yield* all(
    chain1().opacity(1, 0.8),
    chain1().end(1, 1, linear),
    chain2().opacity(1, 0.8),
    chain2().end(1, 1, linear),
  );

  yield* waitFor(1);

  // Prohibition pop
  yield* all(
    prohibitImg().opacity(1, 0.6),
    prohibitImg().scale(1, 0.8, easeOutElastic),
  );

  yield* waitFor(1.5);

  // Shatter transition
  yield* all(
    brainImg().opacity(0, 0.6),
    prohibitImg().opacity(0, 0.6),
    chain1().opacity(0, 0.6),
    chain2().opacity(0, 0.6),
  );

  // Particles fly out
  yield* all(
    ...particles.map((p, i) =>
      all(
        p().opacity(1, 0.2),
        p().x((i % 2 ? 1 : -1) * (300 + i * 80), 1.2, easeInBack),
        p().y((i < 3 ? -1 : 1) * (200 + i * 50), 1.2, easeInBack),
      )
    )
  );

  yield* all(...particles.map(p => p().opacity(0, 0.4)));

  // Strong reveal + zoom
  yield* freeManImg().opacity(1, 0.8);
  yield* stage().scale(1.15, 1.5, easeInOutCubic);

  yield* waitFor(4);

  // Fade out
  yield* all(
    stage().opacity(0, 1),
    stage().scale(1, 1),
  );
});
