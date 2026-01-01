// src/videos/gods-6-rules/scenes/outro.tsx
// LEARNING: Call-to-action, subscribe buttons, end screen layout

import {makeScene2D, Txt, Rect, Circle, Node, Gradient} from '@motion-canvas/2d';
import {all, createRef, waitFor, sequence, loop} from '@motion-canvas/core';
import {easeOutBack, easeInOutCubic, linear} from '@motion-canvas/core/lib/tweening';

export default makeScene2D(function* (view) {
  // Audio: 12 seconds for outro
  const OUTRO_DURATION = 12;
  
  // ==========================================
  // TECHNIQUE 13: YouTube End Screen Layout
  // ==========================================
  
  // YouTube end screens need specific positioning:
  // - Subscribe button: usually top-right
  // - Video suggestions: bottom corners
  // - Keep center clear for main CTA
  
  const background = createRef<Rect>();
  const mainCTA = createRef<Txt>();
  const question = createRef<Txt>();
  const subscribeButton = createRef<Rect>();
  const likeButton = createRef<Rect>();
  const commentButton = createRef<Rect>();
  
  // Animated glow elements
  const glowCircles: any[] = [];
const bgGradient = new Gradient({
  type: 'linear',
  angle: 135, // 135deg diagonal
  stops: [
    { offset: 0,   color: '#1e3a8a' }, // start
    { offset: 0.5, color: '#0f172a' }, // middle (darkest)
    { offset: 1,   color: '#1e3a8a' }, // end (back to original blue)
  ],
});
  
  view.add(
    <>
      <Rect
        ref={background}
        width={1920}
        height={1080}
        fill={bgGradient}
      />
      
      {/* ==========================================
          GLOWING BACKGROUND CIRCLES
          ========================================== */}
      {/* We'll create these programmatically below */}
      
      {/* ==========================================
          MAIN CTA - CENTER
          ========================================== */}
      <Txt
        ref={mainCTA}
        y={-200}
        fill={'#ffffff'}
        fontSize={64}
        fontWeight={900}
        text={'Faith Builds Abundance'}
        shadowBlur={30}
        shadowColor={'#fbbf24'}
        opacity={0}
        scale={0.8}
      />
      
      {/* Question for engagement */}
      <Txt
        ref={question}
        y={-100}
        width={1200}
        fill={'#cbd5e1'}
        fontSize={36}
        text={'Which of these 6 rules speaks to you most?'}
        textAlign={'center'}
        textWrap
        opacity={0}
      />
      
      {/* ==========================================
          ACTION BUTTONS - BOTTOM CENTER
          ========================================== */}
      
      {/* Like Button */}
      <Rect
        ref={likeButton}
        x={-320}
        y={150}
        width={280}
        height={200}
        fill={'#1e293b'}
        radius={20}
        stroke={'#10b981'}
        lineWidth={5}
        opacity={0}
        scale={0.8}
      >
        <Txt
          y={-50}
          fontSize={70}
          text={'👍'}
        />
        <Txt
          y={40}
          fill={'#10b981'}
          fontSize={36}
          fontWeight={900}
          text={'LIKE'}
        />
      </Rect>
      
      {/* Subscribe Button (CENTER - most important) */}
      <Rect
        ref={subscribeButton}
        x={0}
        y={150}
        width={280}
        height={200}
        fill={'#ef4444'}
        radius={20}
        opacity={0}
        scale={0.8}
      >
        <Txt
          y={-50}
          fontSize={70}
          text={'🔔'}
        />
        <Txt
          y={40}
          fill={'#ffffff'}
          fontSize={32}
          fontWeight={900}
          text={'SUBSCRIBE'}
        />
      </Rect>
      
      {/* Comment Button */}
      <Rect
        ref={commentButton}
        x={320}
        y={150}
        width={280}
        height={200}
        fill={'#1e293b'}
        radius={20}
        stroke={'#3b82f6'}
        lineWidth={5}
        opacity={0}
        scale={0.8}
      >
        <Txt
          y={-50}
          fontSize={70}
          text={'💬'}
        />
        <Txt
          y={40}
          fill={'#3b82f6'}
          fontSize={32}
          fontWeight={900}
          text={'COMMENT'}
        />
      </Rect>
      
      {/* Channel name/CTA */}
      <Txt
        y={400}
        fill={'#fbbf24'}
        fontSize={28}
        fontWeight={700}
        text={'@YourFinanceChannel • Faith-Based Money Wisdom'}
        opacity={0}
        ref={createRef<Txt>()}
      />
    </>
  );
  
  // ==========================================
  // TECHNIQUE 14: Animated Background Glow
  // ==========================================
  
  const glowContainer = createRef<Node>();
  view.add(<Node ref={glowContainer} opacity={0.3} />);
  
  for (let i = 0; i < 8; i++) {
    const glow = createRef<Circle>();
    const angle = (i / 8) * Math.PI * 2;
    const radius = 600;
    
    glowContainer().add(
      <Circle
        ref={glow}
        x={Math.cos(angle) * radius}
        y={Math.sin(angle) * radius}
        size={200}
        fill={'#fbbf24'}
        opacity={0.2}
      />
    );
    
    glowCircles.push({ ref: glow, angle, radius });
  }
  
  // ==========================================
  // ANIMATION SEQUENCE (12 seconds)
  // ==========================================
  
  // 0-2s: Glow circles fade in and start rotating
  yield* glowContainer().opacity(0.4, 1);
  
  // Start continuous rotation of glow circles
  glowContainer().rotation(0);
  loop(Infinity, function* () {
    yield* glowContainer().rotation(360, 20, linear);
  });
  
  // 1-3s: Main CTA appears
  yield* all(
    mainCTA().opacity(1, 1),
    mainCTA().scale(1, 1, easeOutBack)
  );
  
  // 3-5s: Question appears
  yield* waitFor(0.5);
  yield* all(
    question().opacity(1, 0.8),
    question().position.y(-100, 0.8, easeOutBack)
  );
  
  // 5-8s: Action buttons pop in with stagger
  yield* waitFor(0.5);
  yield* sequence(
    0.2,
    all(
      likeButton().opacity(1, 0.5),
      likeButton().scale(1, 0.5, easeOutBack)
    ),
    all(
      subscribeButton().opacity(1, 0.5),
      subscribeButton().scale(1, 0.5, easeOutBack)
    ),
    all(
      commentButton().opacity(1, 0.5),
      commentButton().scale(1, 0.5, easeOutBack)
    )
  );
  
  // 8-10s: Pulse subscribe button for emphasis
  yield* waitFor(0.5);
  yield* all(
    subscribeButton().scale(1.1, 0.4).to(1, 0.4),
    subscribeButton().fill('#dc2626', 0.4).to('#ef4444', 0.4)
  );
  
  // 10-12s: Channel name appears, hold
  const channelName = view.children()[view.children().length - 1] as Txt;
  yield* channelName.opacity(1, 0.8);
  
  yield* waitFor(2);
  
  // ==========================================
  // TECHNIQUE 15: Optional Continuous Animation
  // ==========================================
  
  // Keep buttons subtly pulsing while end screen is visible
  // (YouTube typically shows end screens for 10-20 seconds)
yield* loop(3, function* () {
  yield* likeButton().scale(1.05, 0.8).to(1, 0.8);
  yield* waitFor(0.3);
  yield* commentButton().scale(1.05, 0.8).to(1, 0.8);
});
  
  // Final fadeout
  yield* all(
    ...view.children().map(child => child.opacity(0, 1))
  );
});

// ==========================================
// WHAT YOU LEARNED:
// ==========================================

/*
1. END SCREEN LAYOUT
   - Main CTA: Top center (most visible)
   - Buttons: Bottom center (clickable area)
   - Channel name: Very bottom (branding)
   - Leave corners clear for YouTube elements

2. BUTTON HIERARCHY
   - Subscribe button: CENTER and biggest emphasis
   - Like/Comment: Sides, less emphasis
   - Use color to guide attention (red = subscribe)

3. CONTINUOUS ANIMATIONS
   - loop(Infinity) for endless rotation
   - loop(3) for limited repeats
   - Great for end screens that stay visible

4. ENGAGEMENT TACTICS
   - Ask a question (drives comments)
   - Clear visual buttons (drives actions)
   - Pulse/animate to draw attention

5. TIMING FOR 12s AUDIO
   - 0-5s: Set the scene (CTA, question)
   - 5-8s: Present options (buttons)
   - 8-12s: Emphasis and hold

6. PRODUCTION TIPS
   - Keep end screens simple
   - Don't overcrowd with text
   - Make buttons large and clear
   - Test on mobile (50% of viewers)

YOUTUBE END SCREEN SPECS:
- Shows last 5-20 seconds of video
- Subscribe button can overlay your video
- Leave 300px margins on sides for video suggestions
- Test your layout in YouTube Studio

NEXT: Putting it all together in project.ts!
*/
