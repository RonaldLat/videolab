// FILE: src/shared/animations/commonAnimations.ts
//
// CONCEPT: Reusable animation functions
// WHY: Consistent motion feel across all content
// HOW: Functions that return animation generators (yield* pattern)
//
// IMPORTANT CONCEPT: Generator Functions (function*)
// The * means this function can be paused and resumed.
// yield* means "run this animation and wait for it to finish"
// This is how Motion Canvas controls timing.

import { ThreadGenerator } from '@motion-canvas/core';
import { Node } from '@motion-canvas/2d';

/**
 * FADE IN
 * Simple opacity animation from invisible to visible
 * 
 * Usage: yield* fadeIn(myElement, 0.8);
 */
export function* fadeIn(node: Node, duration = 0.6): ThreadGenerator {
  node.opacity(0);                    // Set initial state
  yield* node.opacity(1, duration);   // Animate to final state
}

/**
 * SLIDE IN FROM BOTTOM
 * Moves element up while fading in - feels like content "rising"
 * Common for text reveals and card entrances
 * 
 * Usage: yield* slideInFromBottom(myCard, 50, 0.8);
 */
export function* slideInFromBottom(
  node: Node,
  distance = 50,
  duration = 0.8
): ThreadGenerator {
  node.opacity(0);
  node.position.y(node.position.y() + distance);  // Move down first
  
  // Note: These don't have yield* because we want them to happen together
  // The animations will run in parallel
  yield* node.opacity(1, duration);
  yield* node.position.y(node.position.y() - distance, duration);
}

/**
 * SCALE BOUNCE
 * Pops element in with a slight overshoot then settles
 * Great for attention-grabbing moments
 * 
 * The bounce: scales to 1.1 (110%) then back to 1.0 (100%)
 * 
 * Usage: yield* scaleBounce(logo);
 */
export function* scaleBounce(node: Node, duration = 0.6): ThreadGenerator {
  node.scale(0);                           // Start invisible (scale 0)
  yield* node.scale(1.1, duration * 0.6);  // Pop to 110% - quick
  yield* node.scale(1, duration * 0.4);    // Settle to 100% - slower
}

/**
 * PULSE
 * Subtle scale animation for emphasis - like a heartbeat
 * Use to draw attention without being aggressive
 * 
 * Usage: yield* pulse(importantElement);
 */
export function* pulse(node: Node, scale = 1.05, duration = 0.4): ThreadGenerator {
  yield* node.scale(scale, duration / 2);     // Grow
  yield* node.scale(1, duration / 2);         // Shrink back
}

/**
 * PRO TIP: Create your own animations!
 * 
 * Want a slide from left? Copy slideInFromBottom and change:
 *   node.position.x(node.position.x() - distance);
 * 
 * Want a rotation entrance? Add:
 *   node.rotation(0);
 *   yield* node.rotation(360, duration);
 */
