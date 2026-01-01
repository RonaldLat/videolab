import {makeScene2D, Node, Img, Rect, Txt, Line} from '@motion-canvas/2d';

import {
  all,
  waitFor,
  createRef,
  easeInOutCubic,
  easeOutElastic,
  easeInBack,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const stage = createRef<Node>();

  const number = createRef<Txt>();
  const title = createRef<Txt>();
  const victimImg = createRef<Img>();
  const strongImg = createRef<Img>();

  const arrows: ReturnType<typeof createRef<Line>>[] = [];
  for (let i = 0; i < 8; i++) {
    arrows.push(createRef<Line>());
  }

  view.add(
    <Node ref={stage} cache>
      <Rect width={1920} height={1080} fill="#0f0f1a" />

      <Txt
        ref={number}
        text="3."
        fontFamily="Impact"
        fontSize={300}
        fill="#ff4444"
        x={-600}
        y={-100}
        opacity={1}
        shadowBlur={20}
        shadowColor="#ff0000"
      />

      <Txt
        ref={title}
        text='Has a victim mentality.'
        fontFamily="Impact"
        fontSize={90}
        fill="#ffffff"
        y={-300}
        opacity={1}
        shadowBlur={10}
        shadowColor="#ffffff"
      />

      {/* Victim: Man with pointing fingers - reliable direct URL */}
      <Img
        ref={victimImg}
        src="https://thumbs.dreamstime.com/b/concept-public-condemnation-victim-blaming-bullying-crying-depressed-man-fingers-point-character-hate-him-internet-410577620.jpg"
        width={900}
        height={630}
        y={100}
        opacity={0}
        smoothing={true}
      />

      {/* Strong: Jim Rohn responsibility quote - clean and motivational */}
      <Img
        ref={strongImg}
        src="https://www.outofstress.com/wp-content/uploads/you-must-take-personal-responsibility-jim-rohn.png"
        width={800}
        height={655}
        y={150}
        opacity={0}
        smoothing={true}
      />

      {/* Blame arrows */}
      {arrows.map((ref, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const startX = Math.cos(angle) * 1200;
        const startY = Math.sin(angle) * 1200;
        return (
          <Line
            ref={ref}
            points={[[startX, startY], [0, 50]]}  // Point toward upper center
            stroke="#ff4444"
            lineWidth={14}
            endArrow
            arrowSize={24}
            opacity={0}
            end={0}
          />
        );
      })}
    </Node>
  );

  // Start with number/title already visible (for smoother entry from previous scene)
  // Or reveal them if you prefer
  yield* waitFor(0.5);

  // Victim reveal
  yield* victimImg().opacity(1, 1);

  // Arrows fly in
  yield* all(
    ...arrows.map(arrow =>
      all(
        arrow().opacity(1, 0.6),
        arrow().end(1, 1.2, easeInBack),
      )
    )
  );

  yield* waitFor(1.5);

  // Shatter/out
  yield* all(
    victimImg().opacity(0, 0.6),
    ...arrows.map(arrow => all(
      arrow().opacity(0, 0.6),
      arrow().end(0, 0.6),
    ))
  );

  // Strong reveal + zoom
  yield* strongImg().opacity(1, 0.8);
  yield* stage().scale(1.15, 1.5, easeInOutCubic);

  yield* waitFor(4);

  // Fade out
  yield* all(
    stage().opacity(0, 1),
    stage().scale(1, 1),
  );
});
