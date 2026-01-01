import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';
import ffmpeg from '@motion-canvas/ffmpeg';

export default defineConfig({
  plugins: [
    motionCanvas({
      // List all your "entry point" project files here
      project: [
        './src/project.ts', 
        './src/videos/pareto-principle/project.ts',
        './src/videos/mental-traps/project.ts',
        './src/videos/gods-6-rules/project.ts',
        './src/videos/101/project.ts',
        './src/videos/8-habits/project.ts',
        './src/videos/armor-of-God/project.ts',
        './src/videos/signs_of_a_weak_man/project.ts',
        './src/videos/ehud_and_the_left_handed_assasin/project.ts',
      ]
    }),
    ffmpeg(),
  ],
});
