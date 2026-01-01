// FILE: src/shared/themes/defaultTheme.ts
// 
// CONCEPT: Themes centralize visual consistency
// WHY: Change colors/fonts once, affect all videos
// HOW: Export an object with all visual properties
//
// This is your visual identity. Every video will use these values.
// Want to rebrand? Change colors here, all videos update.

export const defaultTheme = {
  colors: {
    primary: '#6366f1',      // Indigo - for main elements
    secondary: '#8b5cf6',    // Purple - for accents
    accent: '#ec4899',       // Pink - for highlights
    background: '#0f172a',   // Dark blue - main background
    surface: '#1e293b',      // Lighter dark - cards/panels
    text: '#f1f5f9',         // Off-white - main text
    textDim: '#94a3b8',      // Gray - secondary text
    success: '#10b981',      // Green - for "fix" sections
    warning: '#f59e0b',      // Orange - for warnings
    danger: '#ef4444',       // Red - for traps
  },
  fonts: {
    heading: 'Poppins, sans-serif',
    body: 'Inter, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },
  spacing: {
    xs: 8,
    sm: 16,
    md: 24,
    lg: 32,
    xl: 48,
    xxl: 64,
  },
  animation: {
    fast: 0.3,
    normal: 0.6,
    slow: 1.0,
  },
};

// TypeScript type for theme - allows autocomplete in your editor
export type Theme = typeof defaultTheme;
