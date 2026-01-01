/**
 * BRAND THEME SYSTEM
 * 
 * Centralized theme for all your videos.
 * Change values here and all videos update automatically!
 * 
 * USAGE:
 * import { theme } from '../themes/brand';
 * 
 * <Txt fill={theme.colors.primary} />
 */

export interface Theme {
  colors: {
    // Primary brand colors
    primary: string;
    primaryLight: string;
    primaryDark: string;
    
    // Secondary colors
    secondary: string;
    secondaryLight: string;
    secondaryDark: string;
    
    // Accent colors
    accent: string;
    accentLight: string;
    accentDark: string;
    
    // Semantic colors
    success: string;
    warning: string;
    error: string;
    info: string;
    
    // Backgrounds
    background: string;
    backgroundLight: string;
    backgroundDark: string;
    surface: string;
    
    // Text colors
    text: string;
    textSecondary: string;
    textDisabled: string;
  };
  
  fonts: {
    heading: string;
    body: string;
    mono: string;
  };
  
  fontSizes: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    xxxl: number;
  };
  
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  
  timing: {
    instant: number;
    fast: number;
    normal: number;
    slow: number;
    verySlow: number;
  };
  
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

/**
 * DEFAULT THEME
 * Modern, professional style suitable for most content
 */
export const theme: Theme = {
  colors: {
    // Primary - Main brand color
    primary: '#6366f1',
    primaryLight: '#818cf8',
    primaryDark: '#4f46e5',
    
    // Secondary - Complementary color
    secondary: '#8b5cf6',
    secondaryLight: '#a78bfa',
    secondaryDark: '#7c3aed',
    
    // Accent - Highlight color
    accent: '#ec4899',
    accentLight: '#f472b6',
    accentDark: '#db2777',
    
    // Semantic colors
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
    
    // Backgrounds
    background: '#0a0e27',
    backgroundLight: '#1e293b',
    backgroundDark: '#020617',
    surface: '#1e293b',
    
    // Text
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    textDisabled: '#64748b',
  },
  
  fonts: {
    heading: 'Inter, system-ui, -apple-system, sans-serif',
    body: 'Inter, system-ui, -apple-system, sans-serif',
    mono: 'JetBrains Mono, Fira Code, monospace',
  },
  
  fontSizes: {
    xs: 16,
    sm: 20,
    md: 28,
    lg: 40,
    xl: 56,
    xxl: 80,
    xxxl: 120,
  },
  
  spacing: {
    xs: 8,
    sm: 16,
    md: 24,
    lg: 40,
    xl: 64,
    xxl: 96,
  },
  
  timing: {
    instant: 0.2,
    fast: 0.4,
    normal: 0.6,
    slow: 1.0,
    verySlow: 1.5,
  },
  
  radius: {
    sm: 8,
    md: 12,
    lg: 20,
    xl: 32,
    full: 9999,
  },
  
  shadows: {
    sm: 'rgba(0, 0, 0, 0.3)',
    md: 'rgba(0, 0, 0, 0.4)',
    lg: 'rgba(0, 0, 0, 0.5)',
    xl: 'rgba(0, 0, 0, 0.6)',
  },
};

/**
 * LIGHT THEME VARIANT
 * For bright, clean videos
 */
export const lightTheme: Theme = {
  ...theme,
  colors: {
    ...theme.colors,
    background: '#ffffff',
    backgroundLight: '#f8fafc',
    backgroundDark: '#f1f5f9',
    surface: '#ffffff',
    text: '#0f172a',
    textSecondary: '#475569',
    textDisabled: '#94a3b8',
  },
};

/**
 * DARK THEME VARIANT
 * Extra dark for dramatic effect
 */
export const darkTheme: Theme = {
  ...theme,
  colors: {
    ...theme.colors,
    background: '#000000',
    backgroundLight: '#0a0e27',
    backgroundDark: '#000000',
    surface: '#0a0e27',
  },
};

/**
 * CORPORATE THEME
 * Professional blue theme for business content
 */
export const corporateTheme: Theme = {
  ...theme,
  colors: {
    primary: '#0ea5e9',
    primaryLight: '#38bdf8',
    primaryDark: '#0284c7',
    secondary: '#0891b2',
    secondaryLight: '#06b6d4',
    secondaryDark: '#0e7490',
    accent: '#f97316',
    accentLight: '#fb923c',
    accentDark: '#ea580c',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
    background: '#0f172a',
    backgroundLight: '#1e293b',
    backgroundDark: '#020617',
    surface: '#1e293b',
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    textDisabled: '#64748b',
  },
};

/**
 * USAGE EXAMPLES:
 * 
 * // Default theme
 * import { theme } from '../themes/brand';
 * <Txt fill={theme.colors.primary} fontSize={theme.fontSizes.xl} />
 * 
 * // Light theme
 * import { lightTheme } from '../themes/brand';
 * view.fill(lightTheme.colors.background);
 * 
 * // Corporate theme
 * import { corporateTheme } from '../themes/brand';
 * <Circle fill={corporateTheme.colors.primary} />
 */
