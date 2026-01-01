import { makeScene2D } from '@motion-canvas/2d';
import { Circle, Rect, Txt, Layout } from '@motion-canvas/2d/lib/components';
import { createRef } from '@motion-canvas/core/lib/utils';
import { all } from '@motion-canvas/core/lib/flow';
import { beginSlide } from '@motion-canvas/core';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

export default makeScene2D(function* (view) {
  // References for our objects
  const container = createRef<Layout>();
  const circle = createRef<Circle>();
  const book = createRef<Rect>();
  const title = createRef<Txt>();
  const subtext = createRef<Txt>();

  view.add(
    <>
      {/* 1. SOLID BACKGROUND - Prevents transparency */}
      <Rect
        width={'100%'}
        height={'100%'}
        fill={'#fdfdfd'} // Premium off-white/paper color
      />

      {/* 2. ANIMATION GROUP */}
      <Layout ref={container}>
        
        {/* Background Accent Circle */}
        <Circle
          ref={circle}
          width={0}
          height={0}
          fill={'#e67e22'} // Brand color (Orange/Amber)
          opacity={0.15}
        />

        {/* The Book Icon */}
        <Rect
          ref={book}
          width={140}
          height={180}
          fill={'#2c3e50'} // Dark slate
          radius={12}
          x={0}
          opacity={0}
          shadowBlur={30}
          shadowColor={'rgba(0,0,0,0.15)'}
          shadowOffset={[10, 10]}
        >
          {/* Decorative Book Lines */}
          <Rect width={90} height={12} fill={'#ecf0f1'} y={-40} radius={6} />
          <Rect width={90} height={12} fill={'#ecf0f1'} y={0} radius={6} />
          <Rect width={60} height={12} fill={'#ecf0f1'} y={40} radius={6} />
        </Rect>

        {/* Text Branding */}
        <Layout x={80}>
          <Txt
            ref={title}
            text="BOOK INSIGHTS"
            fill={'#2c3e50'}
            fontFamily={'Montserrat, sans-serif'}
            fontWeight={800}
            fontSize={90}
            x={0}
            opacity={0}
            letterSpacing={2}
          />
          <Txt
            ref={subtext}
            text="Visual Guides to Best Sellers"
            fill={'#7f8c8d'}
            fontFamily={'Inter, sans-serif'}
            fontSize={36}
            y={70}
            opacity={0}
          />
        </Layout>
      </Layout>
    </>
  );

  // --- ANIMATION TIMELINE ---

  // Phase 1: Background accent pops in
  yield* all(
    circle().width(900, 1.2, easeInOutCubic),
    circle().height(900, 1.2, easeInOutCubic),
  );

  // Phase 2: Elements slide apart (Book left, Text right)
  yield* all(
    // Animate Book Icon
    book().x(-320, 1, easeInOutCubic),
    book().opacity(1, 0.6),
    
    // Animate Title
    title().opacity(1, 0.8),
    title().x(240, 1, easeInOutCubic),
    
    // Animate Subtext
    subtext().opacity(1, 1.2),
    subtext().x(240, 1, easeInOutCubic),
  );

  // Phase 3: Subtle "Idle" Floating (Keeps the scene alive)
  yield* all(
    container().y(-15, 2).to(0, 2),
    book().rotation(3, 2).to(0, 2),
  );

  // Pause at the end until you click/progress the slide
  yield* beginSlide('Intro Finished');
});
