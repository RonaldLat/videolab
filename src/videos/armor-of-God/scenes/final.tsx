// src/scenes/07-final.tsx
import {makeScene2D, Txt} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';
import {colors} from '../styles/colors';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);

  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const verse = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={title}
        text="FINISH WITH PRAYER"
        fontSize={72}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={colors.primaryRed}
        y={-50}
        opacity={0}
      />
      
      <Txt
        ref={subtitle}
        text="Ephesians 6:10-18"
        fontSize={42}
        fontFamily="Merriweather, Georgia, serif"
        fill={colors.accentBlue}
        y={30}
        opacity={0}
      />

      <Txt
        ref={verse}
        text="Put on the full armor of God daily"
        fontSize={32}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={colors.textWhite}
        y={100}
        opacity={0}
      />
    </>
  );

  // Animate in
  yield* all(
    title().opacity(1, 0.8),
    subtitle().opacity(1, 0.8).wait(0.3),
    verse().opacity(1, 0.8).wait(0.6),
  );

  yield* waitFor(3);
});
