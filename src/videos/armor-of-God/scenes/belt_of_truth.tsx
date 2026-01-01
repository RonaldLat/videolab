// src/scenes/02-belt-of-truth.tsx
import {makeScene2D, Txt, Rect} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';
import {colors} from '../styles/colors';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);

  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const beltIcon = createRef<Rect>();
  const buckle = createRef<Rect>();
  const checkpoint1 = createRef<Txt>();
  const checkbox1 = createRef<Rect>();
  const checkpoint2 = createRef<Txt>();
  const checkbox2 = createRef<Rect>();

  view.add(
    <>
      <Txt
        ref={title}
        text="BELT OF TRUTH"
        fontSize={64}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={colors.primaryRed}
        y={-300}
        x={-500}
      />
      
      <Txt
        ref={subtitle}
        text="I speak the truth and believe God's Word!"
        fontSize={32}
        fontStyle="italic"
        fontFamily="Merriweather, Georgia, serif"
        fill={colors.textWhite}
        y={-240}
        opacity={0}
      />

      {/* Belt Icon */}
      <Rect
        ref={beltIcon}
        width={200}
        height={40}
        fill={colors.accentOrange}
        stroke={colors.primaryRed}
        lineWidth={4}
        y={-100}
        opacity={0}
        scale={0.5}
      />

      <Rect
        ref={buckle}
        width={60}
        height={50}
        fill={colors.accentOrange}
        stroke={colors.primaryRed}
        lineWidth={4}
        y={-100}
        opacity={0}
        scale={0.5}
      />

      {/* Checkpoints */}
      <Rect
        ref={checkbox1}
        width={30}
        height={30}
        stroke={colors.accentBlue}
        lineWidth={3}
        x={-400}
        y={50}
        opacity={0}
      />
      
      <Txt
        ref={checkpoint1}
        text="✓ I will tell the truth today"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={colors.textWhite}
        x={-230}
        y={50}
        opacity={0}
      />

      <Rect
        ref={checkbox2}
        width={30}
        height={30}
        stroke={colors.accentBlue}
        lineWidth={3}
        x={-400}
        y={120}
        opacity={0}
      />
      
      <Txt
        ref={checkpoint2}
        text="✓ I will remember that God's Word is always true"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={colors.textWhite}
        x={-80}
        y={120}
        opacity={0}
      />
    </>
  );

  // Animate title slide in
  yield* title().x(0, 0.8);
  
  // Fade in subtitle
  yield* subtitle().opacity(1, 0.6);
  
  // Animate belt icon
  yield* all(
    beltIcon().opacity(1, 0.5),
    beltIcon().scale(1, 0.5),
    buckle().opacity(1, 0.5),
    buckle().scale(1, 0.5),
  );
  
  yield* waitFor(0.5);
  
  // Animate checkpoints
  yield* all(
    checkbox1().opacity(1, 0.4),
    checkpoint1().opacity(1, 0.4),
  );
  
  yield* waitFor(0.3);
  
  yield* all(
    checkbox2().opacity(1, 0.4),
    checkpoint2().opacity(1, 0.4),
  );

  yield* waitFor(2);

  // Fade out
  yield* all(
    title().opacity(0, 0.5),
    subtitle().opacity(0, 0.5),
    beltIcon().opacity(0, 0.5),
    buckle().opacity(0, 0.5),
    checkbox1().opacity(0, 0.5),
    checkpoint1().opacity(0, 0.5),
    checkbox2().opacity(0, 0.5),
    checkpoint2().opacity(0, 0.5),
  );
});
