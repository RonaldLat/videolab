/**
 * THEME SYSTEM
 * 
 * This is your centralized theme configuration. By keeping all colors,
 * fonts, and spacing in one place, you ensure consistency across all videos.
 * 
 * CONCEPT: Theme-driven design
 * - Modify once, affect all videos
 * - Easy to create brand variations (darkTheme, lightTheme, etc.)
 */

export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    textSecondary: string;
    success: string;
    warning: string;
    error: string;
  };
  fonts: {
    heading: string;
    body: string;
    mono: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  animation: {
    // Standard durations for consistent timing
    fast: number;
    normal: number;
    slow: number;
  };
}

// Default theme - Modern and professional
export const defaultTheme: Theme = {
  colors: {
    primary: '#6366f1',      // Indigo
    secondary: '#8b5cf6',    // Purple
    accent: '#ec4899',       // Pink
    background: '#0f172a',   // Dark slate
    text: '#f8fafc',         // Almost white
    textSecondary: '#94a3b8', // Slate gray
    success: '#10b981',      // Green
    warning: '#f59e0b',      // Amber
    error: '#ef4444',        // Red
  },
  fonts: {
    heading: 'Inter, Arial, sans-serif',
    body: 'Inter, Arial, sans-serif',
    mono: 'JetBrains Mono, Courier New, monospace',
  },
  spacing: {
    xs: 8,
    sm: 16,
    md: 32,
    lg: 64,
    xl: 128,
  },
  animation: {
    fast: 0.3,
    normal: 0.6,
    slow: 1.2,
  },
};

// Export as default for easy importing
export default defaultTheme;
