import { makeScene2D } from '@motion-canvas/2d';
import { Circle, Rect, Txt, Layout, Line } from '@motion-canvas/2d/lib/components';
import { createRef } from '@motion-canvas/core/lib/utils';
import { all, delay, sequence, waitFor } from '@motion-canvas/core/lib/flow';
import { beginSlide } from '@motion-canvas/core';
import { easeOutBack, easeOutExpo, easeInCubic } from '@motion-canvas/core/lib/tweening';

export default makeScene2D(function* (view) {
  const container = createRef<Layout>();
  const leftCover = createRef<Rect>();
  const rightCover = createRef<Rect>();
  const glow = createRef<Circle>();
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  
  const darkBlue = '#2c3e50';
  const accentOrange = '#e67e22';
  const paperWhite = '#fdfdfd';

  view.add(
    <>
      {/* Background */}
      <Rect width={'100%'} height={'100%'} fill={paperWhite} />

      <Layout ref={container} y={20}>
        <Circle
          ref={glow}
          width={100}
          height={100}
          fill={accentOrange}
          opacity={0}
          scale={0}
        />

        {/* LEFT COVER - Rounded on the left side only */}
        <Rect
          ref={leftCover}
          width={100}
          height={220}
          fill={darkBlue}
          radius={[12, 0, 0, 12]} // TL, TR, BR, BL
          x={-50}
          zIndex={2}
        >
           <Rect width={15} height={220} fill={'rgba(0,0,0,0.2)'} x={42.5} />
        </Rect>

        {/* RIGHT COVER - Rounded on the right side only */}
        <Rect
          ref={rightCover}
          width={100}
          height={220}
          fill={darkBlue}
          radius={[0, 12, 12, 0]} // TL, TR, BR, BL
          x={50}
          zIndex={2}
        >
           <Line points={[[-45, -100], [-45, 100]]} stroke={paperWhite} lineWidth={4} opacity={0.5}/>
        </Rect>

        {/* Text Group */}
        <Layout y={150} zIndex={3}>
             <Txt
              ref={title}
              text="SUMMARY VAULT"
              fontFamily={'Montserrat, sans-serif'}
              fontWeight={900}
              fontSize={60}
              fill={darkBlue}
              scale={0}
              opacity={0}
            />
             <Txt
              ref={subtitle}
              text="Unlocking Big Ideas"
              fontFamily={'Inter, sans-serif'}
              fontWeight={400}
              fontSize={28}
              fill={accentOrange}
              y={50}
              scale={0}
              opacity={0}
            />
        </Layout>
      </Layout>
    </>
  );

  // Animation logic
  yield* sequence(
    0.1,
    leftCover().rotation(-2, 0.2).to(0, 0.2),
    rightCover().rotation(2, 0.2).to(0, 0.2),
  );
  
  yield* waitFor(0.3);

  yield* all(
    leftCover().x(-220, 0.8, easeOutBack),
    rightCover().x(220, 0.8, easeOutBack),
    
    glow().opacity(0.6, 0.1).to(0, 0.8),
    glow().scale(15, 0.8, easeOutExpo),
    
    delay(0.2, all(
        title().scale(1, 0.6, easeOutBack),
        title().opacity(1, 0.6),
    )),
    delay(0.4, all(
        subtitle().scale(1, 0.6, easeOutBack),
        subtitle().opacity(1, 0.6),
    ))
  );

  yield* container().scale(0.95, 2, easeInCubic);
  yield* beginSlide('End Scene');
});
