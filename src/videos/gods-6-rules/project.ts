// src/videos/gods-6-rules/project.ts
// FINAL ASSEMBLY: Connect all scenes with audio

import {makeProject} from '@motion-canvas/core';

// Import all your scenes
import intro from './scenes/intro?scene';
import rule1 from './scenes/rule1?scene';
import rulesGrid from './scenes/rulesGrid?scene';
import outro from './scenes/outro?scene';

// ==========================================
// TECHNIQUE 16: Audio Integration
// ==========================================

export default makeProject({
  // List all scenes in order
  scenes: [
    intro,      // 8 seconds
    rule1,      // 25 seconds  
    rulesGrid,  // 115 seconds (5 rules × ~23s each)
    outro,      // 12 seconds
  ],
  
  // Total video: ~160 seconds (2 minutes 40 seconds)
  
  // ==========================================
  // ADD YOUR AUDIO FILE
  // ==========================================
  
  // Place your TTS-generated MP3 here:
  // src/global-assets/audio/gods-6-rules-voiceover.mp3
  
  // Then uncomment this line:
  // audio: '../../../global-assets/audio/gods-6-rules-voiceover.mp3',
  
  // Motion Canvas will:
  // 1. Load the audio automatically
  // 2. Play it as scenes animate
  // 3. Let you scrub through with audio
  
  // ==========================================
  // ALTERNATIVE: Separate Audio Per Scene
  // ==========================================
  
  // If you prefer separate audio files per section:
  // Create: intro.mp3, rule1.mp3, rules2-6.mp3, outro.mp3
  // Then in each scene file, add:
  
  // import audioFile from '../assets/intro.mp3';
  // 
  // export default makeScene2D(function* (view) {
  //   useScene().audio = audioFile;
  //   // ... rest of scene
  // });
  
  // ==========================================
  // VIDEO SETTINGS
  // ==========================================
  
  // background: '#0f172a', // Dark blue background
  
  // These are the defaults, but you can customize:
  // resolution: {
  //   width: 1920,
  //   height: 1080,
  // },
  // frameRate: 60,
});

// ==========================================
// AUDIO SYNC WORKFLOW
// ==========================================

/*
STEP-BY-STEP PROCESS:

1. GENERATE AUDIO
   - Use your TTS service with the script I provided
   - Download as MP3
   - Save to: src/global-assets/audio/gods-6-rules-voiceover.mp3

2. TEST TIMING
   - Run: npm start
   - Play the animation
   - Check if scene transitions match audio breaks
   - If audio is faster/slower, adjust waitFor() times in scenes

3. FINE-TUNE SYNC
   - Listen for natural pauses in audio
   - Match your scene transitions to those pauses
   - Example: If speaker pauses for 0.5s between rules,
     add yield* waitFor(0.5) between animations

4. ADVANCED: AUDIO MARKERS
   If your TTS has timestamps (some services provide this):
   
   const audioMarkers = {
     introEnd: 8,
     rule1End: 33,
     rule2End: 55,
     // etc...
   };
   
   Then in scenes:
   yield* waitUntil('introEnd'); // Wait for specific time

5. EXPORT WITH AUDIO
   - Click Render button
   - Motion Canvas includes audio in output
   - Result: gods-6-rules.mp4 with synced audio!

TROUBLESHOOTING:
- Audio not playing? Check file path
- Audio too fast? Slow down TTS speed to 0.9x
- Audio too slow? Speed up TTS to 1.1x
- Sync drift? Your scene timing needs adjustment
*/

// ==========================================
// PROJECT ORGANIZATION
// ==========================================

/*
YOUR FOLDER STRUCTURE:

src/videos/gods-6-rules/
├── project.ts (this file)
├── scenes/
│   ├── intro.tsx (8s)
│   ├── rule1.tsx (25s)
│   ├── rulesGrid.tsx (115s)
│   └── outro.tsx (12s)
├── assets/
│   └── data.ts (if you want to externalize rule text)
└── README.md (notes about this video)

src/global-assets/
└── audio/
    └── gods-6-rules-voiceover.mp3 (your TTS audio)

BENEFITS:
✅ Each scene is independent
✅ Easy to edit one section without breaking others
✅ Can re-render just one scene if needed
✅ Audio stays in sync automatically
*/

// ==========================================
// RENDERING THE FINAL VIDEO
// ==========================================

/*
RENDER COMMAND:
npm run render -- --project=src/videos/gods-6-rules/project.ts

OUTPUT SETTINGS IN UI:
- Format: MP4 (H.264)
- Quality: High (or Medium for faster)
- Frame Rate: 60fps (smooth animations)
- Resolution: 1920×1080 (YouTube standard)
- Audio: Included automatically

RENDER TIME ESTIMATE:
- ~160 second video at 60fps = ~9,600 frames
- On modern computer: 10-20 minutes
- Render overnight if you have slower hardware

ADVANCED: Background Rendering
motion-canvas render \
  --project=src/videos/gods-6-rules/project.ts \
  --output=renders/gods-6-rules.mp4 \
  --quality=high

This runs in terminal without opening browser!
*/

// ==========================================
// NEXT VIDEO WORKFLOW
// ==========================================

/*
Once you finish this video, creating the next one is FAST:

1. Run: npm run new-video "Your New Topic"
2. Copy intro.tsx and outro.tsx (they're reusable!)
3. Create 1-2 new middle scenes with your content
4. Generate new audio with TTS
5. Connect scenes in project.ts
6. Render!

With practice, you can create a new video in 2-3 hours:
- 30 min: Script writing
- 15 min: TTS generation
- 90 min: Scene creation (copying & modifying templates)
- 30 min: Review, fine-tune, render

YOU NOW HAVE A PRODUCTION SYSTEM! 🎉
*/
