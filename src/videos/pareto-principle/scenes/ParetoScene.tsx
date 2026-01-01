import {makeScene2D, Txt, Rect, Line} from '@motion-canvas/2d';
import {
  all,
  waitFor,
  createRef,
  createSignal,
  tween,
  easeOutCubic,
  easeInOutCubic,
  loop,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  /* -------------------------------------------------
     BACKGROUND
  --------------------------------------------------*/
  const bgRef = createRef<Rect>();

  view.add(
    <Rect
      ref={bgRef}
      width={1920}
      height={1080}
      fill="#0f172a"
    />
  );

  /* Subtle animated grid line */
  const gridRef = createRef<Line>();
  view.add(
    <Line
      ref={gridRef}
      points={[[-960, 0], [960, 0]]}
      stroke="#1e293b"
      lineWidth={2}
      opacity={0.4}
    />
  );

  yield* loop(Infinity, function* () {
    yield* gridRef().y(-540, 6, easeInOutCubic);
    yield* gridRef().y(540, 6, easeInOutCubic);
  });

  /* -------------------------------------------------
     MAIN TEXT
  --------------------------------------------------*/
  const textRef = createRef<Txt>();

  view.add(
    <Txt
      ref={textRef}
      text=""
      fontSize={96}
      fill="#ffffff"
      textAlign="center"
      opacity={0}
      y={-200}
    />
  );

  /* -------------------------------------------------
     HOOK
  --------------------------------------------------*/
  textRef().text("80% of results\ncome from 20% of effort");

  yield* all(
    textRef().opacity(1, 0.6),
    textRef().y(-240, 0.6, easeOutCubic),
  );

  yield* waitFor(1.2);
  yield* all(
    textRef().opacity(0, 0.4),
    textRef().y(-300, 0.4),
  );

  /* -------------------------------------------------
     STORY
  --------------------------------------------------*/
  textRef().text("In the 1800s,\n20% of Italians owned\n80% of the land");
  textRef().fontSize(72);

  yield* all(
    textRef().opacity(1, 0.5),
    textRef().y(-240, 0.5),
  );

  yield* waitFor(1.3);
  yield* all(
    textRef().opacity(0, 0.4),
    textRef().y(-300, 0.4),
  );

  /* -------------------------------------------------
     80 / 20 BAR VISUALIZATION
  --------------------------------------------------*/

  const containerRef = createRef<Rect>();
  const glowRef = createRef<Rect>();
  const fillRef = createRef<Rect>();
  const focusTextRef = createRef<Txt>();
  const restTextRef = createRef<Txt>();
  const markerTextRef = createRef<Txt>();

  const focusPercent = createSignal(0);
  const restPercent = createSignal(100);

  view.add(
    <>
      {/* Glow */}
      <Rect
        ref={glowRef}
        width={1020}
        height={100}
        radius={50}
        fill="#22c55e"
        opacity={0.15}
        y={120}
        blur={40}
      />

      {/* Container */}
      <Rect
        ref={containerRef}
        width={1000}
        height={80}
        radius={40}
        fill="#334155"
        y={120}
      />

      {/* Fill */}
      <Rect
        ref={fillRef}
        width={0}
        height={80}
        radius={40}
        fill="#22c55e"
        y={120}
        x={-500}
        offsetX={-1}
      />

      {/* Floating marker */}
      <Txt
        ref={markerTextRef}
        text={() => `${Math.round(focusPercent())}%`}
        fontSize={42}
        fill="#22c55e"
        y={60}
        x={-500}
        opacity={0}
      />

      {/* Labels */}
      <Txt
        ref={focusTextRef}
        text={() => `Focus: ${Math.round(focusPercent())}%`}
        fontSize={44}
        fill="#22c55e"
        y={230}
        x={-280}
      />

      <Txt
        ref={restTextRef}
        text={() => `Rest: ${Math.round(restPercent())}%`}
        fontSize={44}
        fill="#94a3b8"
        y={230}
        x={280}
      />
    </>
  );

  // Animate bar, glow, numbers, and marker together
  yield* all(
    glowRef().opacity(0.3, 0.6),
    markerTextRef().opacity(1, 0.6),
  );

  yield* tween(1.8, value => {
    const focus = 20 * value;
    const rest = 100 - focus;
    const width = 200 * value;
    const xPos = -500 + width;

    focusPercent(focus);
    restPercent(rest);

    fillRef().width(width);
    markerTextRef().x(xPos);
  });

  yield* waitFor(1);

  /* -------------------------------------------------
     PRINCIPLE
  --------------------------------------------------*/
  yield* all(
    containerRef().opacity(0, 0.4),
    fillRef().opacity(0, 0.4),
    glowRef().opacity(0, 0.4),
    focusTextRef().opacity(0, 0.4),
    restTextRef().opacity(0, 0.4),
    markerTextRef().opacity(0, 0.4),
  );

  textRef().text("This is the\nPareto Principle");
  textRef().fontSize(84);

  yield* all(
    textRef().opacity(1, 0.6),
    textRef().y(-240, 0.6),
  );

  yield* waitFor(1.2);
  yield* textRef().opacity(0, 0.4);

  /* -------------------------------------------------
     CTA
  --------------------------------------------------*/
  textRef().text("Find the 20%\nthat matters.\nDouble down.");
  textRef().fontSize(64);

  yield* all(
    textRef().opacity(1, 0.6),
    textRef().y(-240, 0.6),
  );

  yield* waitFor(2);
});
