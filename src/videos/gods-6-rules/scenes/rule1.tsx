// src/videos/gods-6-rules/scenes/rule1.tsx
// LEARNING: Layout system, SVG icons, staggered animations, image handling

import {makeScene2D, Txt, Rect, Node, Circle, Img, Line} from '@motion-canvas/2d';
import {all, createRef, waitFor, sequence, createSignal} from '@motion-canvas/core';
import {easeOutBack, easeInOutCubic} from '@motion-canvas/core/lib/tweening';

export default makeScene2D(function* (view) {
  // Audio: 25 seconds for Rule 1
  const RULE_DURATION = 25;
  
  // ==========================================
  // TECHNIQUE 6: Layout System (Split Screen)
  // ==========================================
  
  const background = createRef<Rect>();
  const leftPanel = createRef<Node>();
  const rightPanel = createRef<Node>();
  const ruleNumber = createRef<Txt>();
  const ruleTitle = createRef<Txt>();
  
  view.add(
    <>
      <Rect
        ref={background}
        width={1920}
        height={1080}
      />
      
      {/* ==========================================
          LEFT PANEL: Icon/Visual (40% width)
          ========================================== */}
      <Node ref={leftPanel} x={-480} opacity={0}>
        {/* Decorative circle background for icon */}
        <Circle
          size={400}
          fill={'rgba(251, 191, 36, 0.1)'}
          stroke={'#fbbf24'}
          lineWidth={4}
        />
        
        {/* 
        TECHNIQUE 7: Using Emojis as Icons (Quick Method)
        For production: Use actual images
        */}
        <Txt
          fontSize={180}
          text={'🕊️'} // Peace dove emoji
          y={-20}
        />
        
        {/* Icon label */}
        <Txt
          y={220}
          fill={'#fbbf24'}
          fontSize={28}
          fontWeight={700}
          text={'PEACE > PROFIT'}
        />
      </Node>
      
      {/* ==========================================
          RIGHT PANEL: Text Content (60% width)
          ========================================== */}
      <Node ref={rightPanel} x={300} opacity={0}>
        {/* Rule number badge */}
        <Circle
          ref={ruleNumber}
          x={-280}
          y={-280}
          size={80}
          fill={'#fbbf24'}
          scale={0}
        >
          <Txt
            fill={'#0f172a'}
            fontSize={40}
            fontWeight={900}
            text={'1'}
          />
        </Circle>
        
        {/* Rule title */}
        <Txt
          ref={ruleTitle}
          y={-280}
          fill={'#ffffff'}
          fontSize={48}
          fontWeight={900}
          text={"Don't Lose Your Peace"}
          textAlign={'left'}
          x={-100}
        />
        
        {/* Horizontal divider line */}
        <Line
          points={[
            [-280, -220],
            [280, -220]
          ]}
          stroke={'#fbbf24'}
          lineWidth={3}
          opacity={0}
          ref={createRef<Line>()}
        />
        
        {/* "Rule:" label and text */}
        <Rect
          y={-130}
          width={600}
          height={80}
          fill={'rgba(251, 191, 36, 0.15)'}
          radius={10}
          opacity={0}
          ref={createRef<Rect>()}
        >
          <Txt
            fill={'#fbbf24'}
            fontSize={24}
            fontWeight={700}
            text={'RULE:'}
            x={-240}
            textAlign={'left'}
          />
          <Txt
            fill={'#ffffff'}
            fontSize={24}
            text={'Protect your peace before your profit.'}
            x={20}
            textAlign={'left'}
          />
        </Rect>
        
        {/* "Why:" section header */}
        <Txt
          y={-20}
          fill={'#fbbf24'}
          fontSize={32}
          fontWeight={700}
          text={'Why:'}
          x={-245}
          textAlign={'left'}
          opacity={0}
          ref={createRef<Txt>()}
        />
      </Node>
    </>
  );
  
  // ==========================================
  // TECHNIQUE 8: Bullet Points with Icons
  // ==========================================
  
  const bulletPoints = [
    { icon: '⚠️', text: 'Anxiety costs more than any bad investment.' },
    { icon: '🛡️', text: 'Faith keeps you steady when the market shakes.' },
    { icon: '✨', text: 'God multiplies peace before He multiplies profit.' },
  ];
  
  const bullets: any[] = [];
  
  bulletPoints.forEach((bullet, index) => {
    const bulletContainer = createRef<Node>();
    const bulletIcon = createRef<Txt>();
    const bulletText = createRef<Txt>();
    
    rightPanel().add(
      <Node
        ref={bulletContainer}
        y={40 + index * 90}
        opacity={0}
      >
        {/* Bullet icon */}
        <Txt
          ref={bulletIcon}
          x={-260}
          fontSize={32}
          text={bullet.icon}
        />
        
        {/* Bullet text */}
        <Txt
          ref={bulletText}
          x={-200}
          width={520}
          fill={'#cbd5e1'}
          fontSize={22}
          text={bullet.text}
          textAlign={'left'}
          textWrap
        />
      </Node>
    );
    
    bullets.push(bulletContainer);
  });
  
  // ==========================================
  // ANIMATION SEQUENCE (25 seconds)
  // ==========================================
  
  // 0-3s: Panels slide in from sides
  yield* all(
    leftPanel().opacity(1, 0.5),
    leftPanel().position.x(-480, 1, easeOutBack),
    rightPanel().opacity(1, 0.5),
    rightPanel().position.x(300, 1, easeOutBack)
  );
  
  // 3-5s: Rule number pops in
  yield* ruleNumber().scale(1, 0.6, easeOutBack);
  
  // 5-7s: Title and divider
const divider = createRef<Line>(); // at the top with other refs

// ... inside the rightPanel Node:
<Line
  ref={divider}  // ← Critical: attach the ref here
  points={[[-280, -220], [280, -220]]}
  stroke={'#fbbf24'}
  lineWidth={3}
  opacity={0}
/>
yield* ruleTitle().opacity(1, 0.5);
yield* waitFor(0.3);
yield* divider().opacity(1, 0.5);
  
  // 7-10s: Rule box slides up
  const ruleBox = rightPanel().children()[4] as Rect;
  yield* all(
    ruleBox.opacity(1, 0.8),
    ruleBox.position.y(-130, 0.8, easeOutBack)
  );
  
  // 10-12s: "Why:" label
  const whyLabel = rightPanel().children()[5] as Txt;
  yield* whyLabel.opacity(1, 0.5);
  
  // 12-20s: Bullets appear with stagger
  yield* sequence(
    0.8, // 0.8 second between each bullet
    ...bullets.map(bullet =>
      all(
        bullet().opacity(1, 0.6),
        bullet().position.x(0, 0.6, easeOutBack)
      )
    )
  );
  
  // 20-25s: Hold for viewer to read, slight emphasis animation
  yield* waitFor(2);
  
  // Pulse the left panel icon for emphasis
  yield* all(
    leftPanel().scale(1.05, 0.4).to(1, 0.4),
    ruleNumber().scale(1.15, 0.4).to(1, 0.4)
  );
  
  yield* waitFor(1);
  
  // ==========================================
  // TECHNIQUE 9: Smooth Transitions Between Scenes
  // ==========================================
  
  // Fade out to prepare for Rule 2
  yield* all(
    leftPanel().opacity(0, 0.6),
    rightPanel().opacity(0, 0.6)
  );
});

// ==========================================
// WHAT YOU LEARNED:
// ==========================================

/*
1. LAYOUT SYSTEM
   - Use Node to group related elements
   - Position panels with x/y coordinates
   - Left panel: x={-480}, Right panel: x={300}
   - This creates natural split-screen layout

2. DECORATIVE ELEMENTS
   - Circle backgrounds behind icons
   - Horizontal Line dividers
   - Colored boxes for emphasis (ruleBox)

3. STAGGERED ANIMATIONS
   - sequence(delay, ...animations)
   - Creates professional "one-after-another" effect
   - Much better than all-at-once

4. TEXT WRAPPING
   - textWrap property makes text break into lines
   - Set width to control where it wraps
   - Perfect for bullet points

5. ICON PATTERNS
   - Quick: Use emojis (🕊️ ⚠️ 🛡️)
   - Production: Replace with custom SVG/PNG images
   - Keep consistent size (32-40px for bullets)

6. TIMING STRATEGY FOR 25s AUDIO
   - 0-3s: Layout appears
   - 3-10s: Main content
   - 10-20s: Details (bullets)
   - 20-25s: Emphasis and hold

NEXT: Rules 2-6 follow same pattern with variations
*/
