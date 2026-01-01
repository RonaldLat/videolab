// FILE: src/shared/components/Card.tsx
//
// CONCEPT: Reusable card component for content blocks
// WHY: Consistent container styling across all videos
// HOW: Uses Rect (background shape) with Layout (container for children)
//
// Cards create visual hierarchy and make content scannable.
// The glow effect (shadowBlur) makes cards feel modern and premium.

import { Rect, RectProps, Layout } from '@motion-canvas/2d';
import { defaultTheme } from '../themes/defaultTheme';

export interface CardProps extends RectProps {
  glowColor?: string;  // Optional custom glow color
}

export function Card({ glowColor, children, ...props }: CardProps) {
  return (
    <Rect
      // Background styling
      fill={defaultTheme.colors.surface}
      radius={16}                          // Rounded corners
      padding={defaultTheme.spacing.lg}    // Internal spacing
      
      // Glow effect (the "premium" look)
      shadowColor={glowColor || defaultTheme.colors.primary}
      shadowBlur={20}                      // How soft the glow is
      shadowOffsetY={10}                   // Slight drop shadow
      
      {...props}  // Allow overriding any property
    >
      {/* Layout organizes children vertically with gaps */}
      <Layout direction="column" gap={defaultTheme.spacing.md}>
        {children}
      </Layout>
    </Rect>
  );
}
