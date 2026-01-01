import {makeScene2D, Node, Img, Rect, Txt, Line} from '@motion-canvas/2d';

import {
  all,
  chain,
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
        x={-800}
        opacity={0}
      />

      <Txt
        ref={title}
        text='Has a victim mentality.'
        fontFamily="Impact"
        fontSize={100}
        fill="#ffffff"
        y={-250}
        opacity={0}
      />

      {/* Victim: Man surrounded by pointing fingers (clean illustration-style) */}
      <Img
        ref={victimImg}
        src="https://thumbs.dreamstime.com/b/sad-man-surrounded-hands-pointing-him-out-depressed-ashamed-fingers-harassment-shame-victim-social-disapproval-blame-192169733.jpg"
        width={900}
        height={506}
        opacity={0}
        smoothing={true}
      />

      {/* Strong: Motivational "take responsibility" quote image with confident vibe */}
      <Img
        ref={strongImg}
        src="https://www.outofstress.com/wp-content/uploads/you-must-take-personal-responsibility-jim-rohn.png"
        width={800}
        height={655}
        y={100}          // Moved down to avoid overlapping title/number
        opacity={0}
        smoothing={true}
      />

      {/* Optional subtle dark overlay behind strong image for contrast */}
      <Rect
        width={900}
        height={700}
        fill="#000000"
        opacity={0.4}
        y={100}
        radius={20}
      />

      {/* Blame arrows */}
      {arrows.map((ref, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const startX = Math.cos(angle) * 1000;
        const startY = Math.sin(angle) * 1000;
        return (
          <Line
            ref={ref}
            points={[[startX, startY], [0, 0]]}
            stroke="#ff4444"
            lineWidth={12}
            endArrow
            arrowSize={20}
            opacity={0}
            end={0}
          />
        );
      })}
    </Node>
  );

  // Animation Sequence (unchanged logic, perfect flow)
  yield* all(
    number().opacity(1, 0.8),
    number().x(-600, 1, easeOutElastic),
  );
  yield* title().opacity(1, 0.8);
  yield* waitFor(0.5);

  yield* victimImg().opacity(1, 1);

  yield* all(
    ...arrows.map(arrow =>
      all(
        arrow().opacity(1, 0.6),
        arrow().end(1, 1.2, easeInBack),
      )
    )
  );

  yield* waitFor(1.5);

  yield* all(
    victimImg().opacity(0, 0.6),
    ...arrows.map(arrow => all(
      arrow().opacity(0, 0.6),
      arrow().end(0, 0.6),
    ))
  );

  yield* strongImg().opacity(1, 0.8);
  yield* stage().scale(1.15, 1.5, easeInOutCubic);  // Slight zoom for impact

  yield* waitFor(4);

  yield* all(
    stage().opacity(0, 1),
    stage().scale(1, 1),
  );
});
