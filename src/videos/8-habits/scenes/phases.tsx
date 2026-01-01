/**
 * SDLC SCENE 2: PHASES WITH CAMERA FOCUS
 * 
 * NEW CONCEPTS:
 * 1. Using camera to focus on different parts of a scene
 * 2. Creating a "tour" effect with camera movements
 * 3. Grid layout with camera navigation
 * 4. Combining node animations WITH camera movements
 * 
 * REINFORCED CONCEPTS:
 * - createRefArray() for multiple elements
 * - sequence() for staggered animations
 * - all() for simultaneous effects
 * - Layout positioning
 */

import { makeScene2D, Camera, Rect, Circle, Txt, Layout, Node } from '@motion-canvas/2d';
import {
  all,
  sequence,
  createRef,
  createRefArray,
  waitFor,
  easeInOutCubic,
  easeOutCubic,
  easeOutBack,
  linear,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const colors = {
    background: '#0a0e27',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#ec4899',
    success: '#10b981',
    warning: '#f59e0b',
    text: '#f8fafc',
    textDim: '#94a3b8',
    cardBg: '#1e293b',
  };

  view.fill(colors.background);

  /**
   * Create camera and phase card references
   */
  const camera = createRef<Camera>();
  const phaseCards = createRefArray<Layout>();
  const phaseIcons = createRefArray<Circle>();
  const titleText = createRef<Txt>();

  /**
   * SDLC Phases data
   * We'll create cards for each phase and use camera to tour through them
   */
  const phases = [
    {
      number: '1',
      name: 'Planning',
      description: 'Define goals and requirements',
      color: colors.primary,
      position: [-400, -250] as [number, number],
    },
    {
      number: '2',
      name: 'Design',
      description: 'Create architecture and UI/UX',
      color: colors.secondary,
      position: [400, -250] as [number, number],
    },
    {
      number: '3',
      name: 'Development',
      description: 'Write and test code',
      color: colors.accent,
      position: [-400, 250] as [number, number],
    },
    {
      number: '4',
      name: 'Deployment',
      description: 'Release to production',
      color: colors.success,
      position: [400, 250] as [number, number],
    },
  ];

  /**
   * CAMERA STRUCTURE:
   * Everything inside Camera will be affected by camera movements
   */
  view.add(
    <Camera ref={camera}>
      {/* Title at top - will be visible during overview */}
      <Txt
        ref={titleText}
        text="SDLC Phases"
        fontSize={80}
        fontWeight={800}
        fill={colors.text}
        y={-450}
        opacity={0}
      />

      {/* Create phase cards dynamically */}
      {phases.map((phase) => (
        <Layout
          ref={phaseCards}
          position={phase.position}
          opacity={0.01}
          scale={0.8}
        >
          <Rect
            width={350}
            height={200}
            fill={colors.cardBg}
            radius={20}
            shadowBlur={30}
            shadowColor="rgba(0,0,0,0.5)"
          >
            {/* Phase number circle */}
            <Circle
              ref={phaseIcons}
              x={-120}
              y={-60}
              width={70}
              height={70}
              fill={phase.color}
            >
              <Txt
                text={phase.number}
                fontSize={40}
                fontWeight={900}
                fill={colors.text}
              />
            </Circle>

            {/* Phase name */}
            <Txt
              text={phase.name}
              fontSize={36}
              fontWeight={700}
              fill={colors.text}
              y={-20}
            />

            {/* Description */}
            <Txt
              text={phase.description}
              fontSize={20}
              fill={colors.textDim}
              y={30}
              textAlign="center"
              maxWidth={300}
            />
          </Rect>
        </Layout>
      ))}

      {/* Connection lines between phases (show process flow) */}
      <Rect
        x={0}
        y={-250}
        width={700}
        height={4}
        fill={colors.textDim}
        opacity={0}
      />
      <Rect
        x={-400}
        y={0}
        width={4}
        height={400}
        fill={colors.textDim}
        opacity={0}
      />
      <Rect
        x={0}
        y={250}
        width={700}
        height={4}
        fill={colors.textDim}
        opacity={0}
      />
    </Camera>
  );

  /**
   * ========================================
   * ANIMATION SEQUENCE: THE CAMERA TOUR
   * ========================================
   */

  /**
   * PHASE 1: Overview - Show all phases
   * Camera starts at default position showing everything
   */
  
  // Fade in title
  yield* titleText().opacity(1, 0.8, easeOutCubic);

  yield* waitFor(0.3);

  /**
   * CONCEPT: Staggered entrance with camera at overview
   * Cards appear one by one while camera shows the full scene
   */
  yield* sequence(
    0.15,
    phaseCards[0].opacity(1, 0.5, easeOutCubic),
    phaseCards[1].opacity(1, 0.5, easeOutCubic),
    phaseCards[2].opacity(1, 0.5, easeOutCubic),
    phaseCards[3].opacity(1, 0.5, easeOutCubic),
  );

  // Scale up cards
  yield* all(
    phaseCards[0].scale(1, 0.6, easeOutBack),
    phaseCards[1].scale(1, 0.6, easeOutBack),
    phaseCards[2].scale(1, 0.6, easeOutBack),
    phaseCards[3].scale(1, 0.6, easeOutBack),
  );

  yield* waitFor(1.5);

  /**
   * PHASE 2: Focus Tour - Visit each phase
   * 
   * NEW PATTERN: Camera Tour
   * - Zoom in on each element
   * - Give it emphasis
   * - Move to next element
   * 
   * This creates a "guided tour" effect!
   */

  // Focus on Phase 1: Planning
  yield* all(
    camera().centerOn(phaseCards[0], 1.5, easeInOutCubic),
    camera().zoom(1.8, 1.5, easeInOutCubic),
    // Pulse the icon while camera focuses
    phaseIcons[0].scale(1.2, 0.5, easeOutBack),
  );

  yield* waitFor(1);

  // Return icon to normal before moving
  yield* phaseIcons[0].scale(1, 0.3, easeInOutCubic);

  // Focus on Phase 2: Design
  yield* all(
    camera().centerOn(phaseCards[1], 1.2, easeInOutCubic),
    phaseIcons[1].scale(1.2, 0.5, easeOutBack),
  );

  yield* waitFor(1);
  yield* phaseIcons[1].scale(1, 0.3, easeInOutCubic);

  // Focus on Phase 3: Development
  yield* all(
    camera().centerOn(phaseCards[2], 1.2, easeInOutCubic),
    phaseIcons[2].scale(1.2, 0.5, easeOutBack),
  );

  yield* waitFor(1);
  yield* phaseIcons[2].scale(1, 0.3, easeInOutCubic);

  // Focus on Phase 4: Deployment
  yield* all(
    camera().centerOn(phaseCards[3], 1.2, easeInOutCubic),
    phaseIcons[3].scale(1.2, 0.5, easeOutBack),
  );

  yield* waitFor(1);
  yield* phaseIcons[3].scale(1, 0.3, easeInOutCubic);

  /**
   * PHASE 3: Return to overview
   * 
   * CONCEPT: camera().reset()
   * Returns camera to starting position (0, 0) with zoom 1
   */
  yield* camera().reset(2, easeInOutCubic);

  yield* waitFor(1);

  /**
   * PHASE 4: Finale - Emphasize all phases together
   */
  yield* all(
    phaseIcons[0].scale(1.15, 0.4, easeOutBack),
    phaseIcons[1].scale(1.15, 0.4, easeOutBack),
    phaseIcons[2].scale(1.15, 0.4, easeOutBack),
    phaseIcons[3].scale(1.15, 0.4, easeOutBack),
  );

  yield* all(
    phaseIcons[0].scale(1, 0.4, easeInOutCubic),
    phaseIcons[1].scale(1, 0.4, easeInOutCubic),
    phaseIcons[2].scale(1, 0.4, easeInOutCubic),
    phaseIcons[3].scale(1, 0.4, easeInOutCubic),
  );

  yield* waitFor(1.5);
});

/**
 * ========================================
 * WHAT YOU LEARNED
 * ========================================
 * 
 * NEW PATTERNS:
 * 
 * 1. CAMERA TOUR PATTERN:
 *    - Start with overview (zoom out)
 *    - Focus on each element (zoom in + centerOn)
 *    - Add emphasis while focused (scale, pulse)
 *    - Move to next element
 *    - Return to overview (reset)
 * 
 * 2. COMBINING CAMERA + NODE ANIMATIONS:
 *    yield* all(
 *      camera().centerOn(element, duration),
 *      element().scale(1.2, duration),  // Emphasize while focusing
 *    )
 *    
 *    This creates dynamic, engaging content!
 * 
 * 3. WORLD SPACE vs VIEWPORT:
 *    - Elements are positioned in world space (absolute positions)
 *    - Camera determines what's visible in the viewport
 *    - Moving camera right makes scene appear to move left
 * 
 * KEY CAMERA METHODS USED:
 * - camera().centerOn(element, duration, easing)
 * - camera().zoom(level, duration, easing)
 * - camera().reset(duration, easing)
 * 
 * ========================================
 * DESIGN PATTERN: GUIDED TOUR
 * ========================================
 * 
 * This scene demonstrates the "Guided Tour" pattern:
 * 1. Show full context (overview)
 * 2. Guide viewer through each important element
 * 3. Emphasize current focus
 * 4. Return to full context
 * 
 * Perfect for:
 * - Educational content
 * - Product features
 * - Step-by-step processes
 * - Complex diagrams
 * 
 * ========================================
 * TRY MODIFYING:
 * ========================================
 * 
 * 1. Change tour order:
 *    Visit phases in different sequence
 * 
 * 2. Adjust zoom levels:
 *    camera().zoom(2.5, ...) for closer view
 * 
 * 3. Add rotation:
 *    camera().rotation(15, 1) while focusing
 * 
 * 4. Change timing:
 *    Longer/shorter pauses on each phase
 * 
 * 5. Add more elements:
 *    Create more cards and tour through them
 */
