import { makeScene2D, Txt, Rect, Circle, Node, Gradient } from '@motion-canvas/2d';
import { all, createRef, waitFor, createSignal, useScene } from '@motion-canvas/core';
import { easeOutCubic, easeInOutCubic } from '@motion-canvas/core/lib/tweening';

export default makeScene2D(function*(view) {
  // ==========================================
  // TECHNIQUE 1: Audio Synchronization
  // ==========================================

  // Get audio from the scene - Motion Canvas reads MP3 duration
  // const audio = useScene().audio;

  // You can get precise timing from audio
  // We'll use manual timing based on your script, but you can also:
  // const audioDuration = audio.duration; // Total audio length
  // Then calculate: yield* waitFor(audioDuration * 0.3); // 30% through

  // For this video: Intro is 8 seconds of audio
  const INTRO_DURATION = 8;

  // ==========================================
  // TECHNIQUE 2: Gradient Backgrounds
  // ==========================================

  const background = createRef<Rect>();
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const particleContainer = createRef<Node>();

  // Create gradient background
  // Proper linear gradient: top (#1e3a8a) → bottom (#0f172a)
  const bgGradient = new Gradient({
    type: 'linear',
    angle: 180, // 180deg = top to bottom
    stops: [
      { offset: 0, color: '#1e3a8a' },
      { offset: 1, color: '#0f172a' },
    ],
  });

  view.add(
    <Rect
      ref={background}
      width={1920}
      height={1080}
      fill={bgGradient} // ← Use the Gradient object here
    />
  );

  // ==========================================
  // TECHNIQUE 3: Particle System
  // ==========================================

  const particles: any[] = [];
  view.add(<Node ref={particleContainer} opacity={0.6} />);

  // Create floating light particles
  for (let i = 0; i < 20; i++) {
    const particle = createRef<Circle>();
    const randomX = (Math.random() - 0.5) * 1920;
    const randomY = (Math.random() - 0.5) * 1080;
    const randomSize = Math.random() * 8 + 4;

    particleContainer().add(
      <Circle
        ref={particle}
        x={randomX}
        y={randomY}
        size={randomSize}
        fill={'#fbbf24'}
        opacity={Math.random() * 0.5 + 0.3}
      />
    );

    particles.push({ ref: particle, startY: randomY });
  }

  // ==========================================
  // TECHNIQUE 4: Text with Shadow/Glow
  // ==========================================

  view.add(
    <>
      {/* Main title with glow effect */}
      <Txt
        ref={title}
        y={-150}
        fill={'#ffffff'}
        fontSize={100}
        fontWeight={900}
        text={"God's 6 Rules"}
        opacity={0}
        // GLOW EFFECT using shadowBlur
        shadowBlur={40}
        shadowColor={'#fbbf24'}
        shadowOffsetY={0}
      />

      <Txt
        ref={subtitle}
        y={-30}
        fill={'#fbbf24'}
        fontSize={80}
        fontWeight={900}
        text={'for Money'}
        opacity={0}
        shadowBlur={30}
        shadowColor={'#fbbf24'}
      />

      {/* Tagline */}
      <Txt
        y={100}
        fill={'#cbd5e1'}
        fontSize={36}
        fontStyle={'italic'}
        text={'Faith builds abundance.'}
        opacity={0}
        ref={createRef<Txt>()}
      />
    </>
  );

  // ==========================================
  // ANIMATION SEQUENCE (synced to 8-second audio)
  // ==========================================

  // 0-2s: Particles fade in and float
  yield* all(
    particleContainer().opacity(0.8, 1),
    ...particles.map(p =>
      p.ref().position.y(p.startY - 100, INTRO_DURATION, easeOutCubic)
    )
  );

  // Simultaneously, title animates in
  // Title appears immediately
  yield* all(
    title().opacity(1, 1, easeOutCubic),
    title().scale(0.8, 0).to(1, 1, easeOutCubic)
  );

  // Wait 0.5s, THEN animate subtitle
  yield* waitFor(0.5);
  yield* all(
    subtitle().opacity(1, 0.8),
    subtitle().position.y(50, 0.8, easeOutCubic)
  );

  // 3-5s: Tagline appears
  const tagline = view.children()[view.children().length - 1] as Txt;
  yield* waitFor(0.5);
  yield* tagline.opacity(1, 1);

  // 6-8s: Hold and prepare for transition
  yield* waitFor(2);

  // ==========================================
  // TECHNIQUE 5: Scene Transition
  // ==========================================

  // Fade out everything except background
  yield* all(
    title().opacity(0, 0.5),
    subtitle().opacity(0, 0.5),
    tagline.opacity(0, 0.5),
    particleContainer().opacity(0, 0.5)
  );
});

// ==========================================
// WHAT YOU LEARNED:
// ==========================================

/*
1. AUDIO SYNC
   - useScene().audio gives you audio control
   - Plan animations around audio duration
   - Use INTRO_DURATION constant for clarity

2. GRADIENT BACKGROUNDS
   - fill={'linear-gradient(angle, color1 %, color2 %)'}
   - 0deg = left to right
   - 90deg = bottom to top
   - 180deg = top to bottom

3. PARTICLE SYSTEMS
   - Loop to create many elements
   - Random positions/sizes for variety
   - Animate them all together with ...particles.map()

4. TEXT EFFECTS
   - shadowBlur: glow effect
   - shadowColor: glow color
   - shadowOffsetY: drop shadow

5. TIMING STRATEGY
   - Break audio into sections (8 seconds intro)
   - Animate elements to fill that time
   - Use waitFor() to control pacing

NEXT: Rule 1 scene with icon animation and bullet points
*/
