// src/scenes/01-title.tsx
import {makeScene2D, Txt, Line} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';
import {colors} from '../styles/colors';
import '../global.css'

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);
  
  const titleText = createRef<Txt>();
  const subtitleText = createRef<Txt>();
  const verseText = createRef<Txt>();
  const shieldLine1 = createRef<Line>();
  const shieldLine2 = createRef<Line>();
  const shieldLine3 = createRef<Line>();

  view.add(
    <>
      {/* Shield Icon - simplified using lines */}
      <Line
        ref={shieldLine1}
        points={[[-80, -80], [80, -80]]}
        y={-150}
        stroke={colors.primaryRed}
        lineWidth={6}
        opacity={0}
        scale={0.5}
      />
      <Line
        ref={shieldLine2}
        points={[[80, -80], [80, 0], [0, 40]]}
        y={-150}
        stroke={colors.primaryRed}
        lineWidth={6}
        opacity={0}
        scale={0.5}
      />
      <Line
        ref={shieldLine3}
        points={[[0, 40], [-80, 0], [-80, -80]]}
        y={-150}
        stroke={colors.primaryRed}
        lineWidth={6}
        opacity={0}
        scale={0.5}
      />

      {/* Title */}
      <Txt
        ref={titleText}
        text="PUTTING ON the"
        fontSize={60}
        fontWeight={700}
        fontFamily={'New Rocker' }
        fill={colors.textWhite}
        y={-50}
        opacity={0}
      />
      <Txt
        ref={titleText}
        text="THE LORD IS MY shepherd"
        fontSize={60}
        fontWeight={700}
        fontFamily={'Macondo' }
        fill={colors.textWhite}
        y={-50}
        opacity={0}
      />
      
      <Txt
        ref={subtitleText}
        text="ARMOR OF GOD"
        fontSize={72}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={colors.primaryRed}
        y={20}
        opacity={0}
      />

      <Txt
        ref={verseText}
        text="My Daily Routine with Jesus"
        fontSize={38}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={colors.accentBlue}
        y={90}
        opacity={0}
      />
    </>
  );

  // Animate in
  yield* all(
    shieldLine1().opacity(1, 0.8),
    shieldLine1().scale(1, 0.8),
    shieldLine2().opacity(1, 0.8),
    shieldLine2().scale(1, 0.8),
    shieldLine3().opacity(1, 0.8),
    shieldLine3().scale(1, 0.8),
    titleText().opacity(1, 0.6).wait(0.2),
    subtitleText().opacity(1, 0.6).wait(0.4),
    verseText().opacity(1, 0.6).wait(0.6),
  );

  yield* waitFor(2);

  // Animate out
  yield* all(
    shieldLine1().opacity(0, 0.5),
    shieldLine2().opacity(0, 0.5),
    shieldLine3().opacity(0, 0.5),
    titleText().opacity(0, 0.5),
    subtitleText().opacity(0, 0.5),
    verseText().opacity(0, 0.5),
  );
});
