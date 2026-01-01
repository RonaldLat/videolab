// FILE: src/videos/mental-traps/project.ts
//
// CONCEPT: Video project configuration
// WHY: Defines which scenes play and in what order
// HOW: Import scenes and list them in the scenes array
//
// This is like a playlist - Motion Canvas plays each scene in order.
// Scenes transition automatically when they finish their animations.

import { makeProject } from '@motion-canvas/core';

// Import the shared intro (used by all videos)
import IntroScene from '../../shared/scenes/IntroScene';

// Import video-specific scenes
import TitleScene from './scenes/TitleScene';
import BiasScene from './scenes/BiasScene';

// When you create more bias scenes, import them here:
// import BiasScene2 from './scenes/BiasScene2';
// import BiasScene3 from './scenes/BiasScene3';
// ... and so on

export default makeProject({
  // Scenes play in this order:
  scenes: [
    IntroScene,     // Your branding intro
    TitleScene,     // "Your Brain is Lying to You"
    BiasScene,      // First bias
    // BiasScene2,  // Uncomment as you create them
    // BiasScene3,
    // BiasScene4,
    // BiasScene5,
    // BiasScene6,
    // BiasScene7,
    // BiasScene8,
    // BiasScene9,
    // BiasScene10,
    // OutroScene,  // Coming soon!
  ],
});

// IMPORTANT NOTES:
//
// 1. Order matters! Scenes play top to bottom.
//
// 2. Each scene should end with a fade out or transition
//    so the next scene starts cleanly.
//
// 3. To preview a single scene during development:
//    Comment out other scenes temporarily
//
// 4. Scene names can be anything, but keep them descriptive
//
// 5. You can have multiple project files for different videos:
//    - mental-traps/project.ts
//    - productivity-tips/project.ts
//    - morning-routine/project.ts
//    Each imports IntroScene but has different content scenes
