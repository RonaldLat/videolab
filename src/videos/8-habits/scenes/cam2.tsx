/**
 * SOFTWARE DEVELOPMENT LIFECYCLE (SDLC)
 * SCENE 1: TITLE SCREEN WITH CAMERA
 * 
 * NEW CONCEPTS INTRODUCED:
 * 1. Camera component - Pan, zoom, and rotate viewport
 * 2. Camera.centerOn() - Focus on specific elements
 * 3. Camera.zoom() - Change zoom level
 * 4. Camera.reset() - Return to default view
 * 
 * CONCEPTS REINFORCED:
 * - createRef() for single elements
 * - all() for parallel animations
 * - waitFor() for timing
 * - Easing functions
 */

import { makeScene2D, Camera, Txt, Circle, Rect } from '@motion-canvas/2d';
import {
  all,
  createRef,
  waitFor,
  easeInOutCubic,
  easeOutCubic,
  easeOutBack,
} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  // Theme colors
  const colors = {
    background: '#0a0e27',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#ec4899',
    text: '#f8fafc',
    textDim: '#94a3b8',
  };

  view.fill(colors.background);

  /**
   * NEW CONCEPT: Camera Reference
   * 
   * The Camera is like a viewfinder - it controls what part of the scene
   * the viewer sees and from what angle/zoom level.
   * 
   * Think of it like filming with a camera:
   * - Pan: Move the camera left/right/up/down
   * - Zoom: Get closer or further away
   * - Rotate: Tilt the camera angle
   */
  const camera = createRef<Camera>();
  
  // References for scene elements
  const mainTitle = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const circle1 = createRef<Circle>();
  const circle2 = createRef<Circle>();
  const circle3 = createRef<Circle>();

  /**
   * IMPORTANT: Camera Structure
   * 
   * All elements you want the camera to affect must be CHILDREN of the Camera.
   * Elements outside the Camera won't be affected by camera movements.
   * 
   * Structure:
   * <Camera>
   *   <YourElements /> ← These will move with camera
   * </Camera>
   * <OtherElements /> ← These stay fixed (like a watermark)
   */
  view.add(
    <Camera ref={camera}>
      {/* Decorative circles - spread across the scene */}
      <Circle
        ref={circle1}
        x={-600}
        y={-300}
        width={200}
        height={200}
        fill={colors.primary}
        opacity={0}
      />
      <Circle
        ref={circle2}
        x={600}
        y={300}
        width={250}
        height={250}
        fill={colors.secondary}
        opacity={0}
      />
      <Circle
        ref={circle3}
        x={0}
        y={-400}
        width={150}
        height={150}
        fill={colors.accent}
        opacity={0}
      />

      {/* Main title at center */}
      <Txt
        ref={mainTitle}
        text="Software Development"
        fontSize={90}
        fontWeight={900}
        fill={colors.text}
        y={-50}
        opacity={0}
        scale={0.5}
      />

      {/* Subtitle */}
      <Txt
        ref={subtitle}
        text="Lifecycle"
        fontSize={110}
        fontWeight={700}
        fill={colors.primary}
        y={80}
        opacity={0}
        scale={0.5}
      />

      {/* Small descriptive text */}
      <Txt
        text="A Step-by-Step Journey"
        fontSize={32}
        fill={colors.textDim}
        y={180}
        opacity={0}
      />
    </Camera>
  );

  /**
   * ========================================
   * ANIMATION SEQUENCE
   * ========================================
   */

  /**
   * PHASE 1: Elements fade in
   * Camera is still at default position (0, 0) with zoom 1
   */
  yield* all(
    // Decorative circles
    circle1().opacity(0.15, 1, easeOutCubic),
    circle2().opacity(0.1, 1, easeOutCubic),
    circle3().opacity(0.2, 1, easeOutCubic),
  );

  yield* waitFor(0.3);

  // Main title
  yield* all(
    mainTitle().opacity(1, 0.8, easeOutCubic),
    mainTitle().scale(1, 0.8, easeOutBack),
  );

  yield* waitFor(0.2);

  // Subtitle
  yield* all(
    subtitle().opacity(1, 0.8, easeOutCubic),
    subtitle().scale(1, 0.8, easeOutBack),
  );

  yield* waitFor(1);

  /**
   * PHASE 2: Camera zoom in on title
   * 
   * NEW CONCEPT: camera().zoom()
   * 
   * Syntax: camera().zoom(zoomLevel, duration, easing)
   * - zoomLevel: 1 = normal, 2 = 2x zoom in, 0.5 = zoom out
   * - duration: time in seconds
   * - easing: how the zoom progresses
   * 
   * IMPORTANT: Don't use camera().scale() - always use zoom()!
   * The Camera component handles zoom specially for smooth animations.
   */
  yield* camera().zoom(1.3, 1.5, easeInOutCubic);

  yield* waitFor(0.5);

  /**
   * PHASE 3: Pan camera to circle on the left
   * 
   * NEW CONCEPT: camera().centerOn()
   * 
   * You can center the camera on:
   * 1. A specific element: camera().centerOn(element(), duration)
   * 2. A position: camera().centerOn([x, y], duration)
   * 
   * This moves the camera so that the target is at the center of the view.
   */
  yield* all(
    camera().centerOn(circle1(), 1.5, easeInOutCubic),
    camera().zoom(2.5, 1.5, easeInOutCubic),
  );

  yield* waitFor(0.5);

  /**
   * PHASE 4: Pan to circle on the right
   * 
   * Notice how smooth the camera movement is!
   * The camera pans across the scene while maintaining zoom.
   */
  yield* camera().centerOn(circle2(), 2, easeInOutCubic);

  yield* waitFor(0.5);

  /**
   * PHASE 5: Pan to top circle and rotate
   * 
   * NEW CONCEPT: Camera rotation
   * 
   * Just like any other component, you can rotate the camera!
   * This rotates the entire viewport.
   */
  yield* all(
    camera().centerOn(circle3(), 1.5, easeInOutCubic),
    camera().rotation(45, 1.5, easeInOutCubic),
  );

  yield* waitFor(0.8);

  /**
   * PHASE 6: Reset camera to default view
   * 
   * NEW CONCEPT: camera().reset()
   * 
   * This resets:
   * - Position to [0, 0]
   * - Zoom to 1
   * - Rotation to 0
   * 
   * Perfect for returning to the main view!
   */
  yield* camera().reset(2, easeInOutCubic);

  yield* waitFor(1.5);
});

/**
 * ========================================
 * WHAT YOU LEARNED
 * ========================================
 * 
 * NEW CONCEPTS:
 * 
 * 1. CAMERA COMPONENT
 *    - Wrap elements in <Camera> to affect them with camera movements
 *    - Elements outside Camera stay fixed
 *    - Create ref: const camera = createRef<Camera>();
 * 
 * 2. CAMERA METHODS:
 *    - camera().zoom(level, duration, easing)
 *      * Changes zoom level (1 = normal)
 *      * NEVER use scale() on camera!
 *    
 *    - camera().centerOn(target, duration, easing)
 *      * Centers camera on element or position
 *      * Smooth panning to focus on content
 *    
 *    - camera().rotation(degrees, duration, easing)
 *      * Rotates the entire viewport
 *      * Uses camera position as pivot point
 *    
 *    - camera().position([x, y], duration, easing)
 *      * Manually move camera (alternative to centerOn)
 *    
 *    - camera().reset(duration, easing)
 *      * Returns to default: position [0,0], zoom 1, rotation 0
 * 
 * 3. CAMERA THINKING:
 *    - Camera movements are RELATIVE to world space
 *    - When camera moves right, scene appears to move left
 *    - Zoom in = camera gets closer = elements appear larger
 * 
 * REINFORCED CONCEPTS:
 * - all() for parallel animations
 * - Combining different animations (zoom + pan)
 * - waitFor() for pacing
 * - Easing functions for natural movement
 * 
 * ========================================
 * WHY USE CAMERA?
 * ========================================
 * 
 * Instead of moving individual elements, you move the viewport!
 * 
 * WITHOUT Camera:
 * - Move title left 100px
 * - Move circle1 left 100px
 * - Move circle2 left 100px
 * - Move circle3 left 100px
 * - Scale title 2x
 * - Scale circle1 2x
 * - ... (tedious!)
 * 
 * WITH Camera:
 * - camera().position([100, 0], 1)
 * - camera().zoom(2, 1)
 * - Done! Everything moves/scales together!
 * 
 * ========================================
 * NEXT SCENE PREVIEW
 * ========================================
 * 
 * In the next scene, we'll:
 * - Use camera with multiple objects
 * - Create dynamic focus shifts
 * - Build the SDLC phases layout
 * - Combine camera with other animations
 */
