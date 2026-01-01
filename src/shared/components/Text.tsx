// FILE: src/shared/components/Text.tsx
//
// CONCEPT: Reusable text component with consistent styling
// WHY: Avoids repeating style properties everywhere
// HOW: Accepts props and applies theme values
//
// Instead of writing this every time:
//   <Txt fontFamily="Poppins" fontSize={72} fontWeight={700} fill="#f1f5f9" />
// 
// You write this:
//   <StyledText variant="heading" />
//
// This saves time and ensures consistency.

import { Txt, TxtProps } from '@motion-canvas/2d';
import { defaultTheme } from '../themes/defaultTheme';

// Extend TxtProps to add our custom variant property
export interface StyledTextProps extends TxtProps {
  variant?: 'heading' | 'body' | 'caption';
}

export function StyledText({ variant = 'body', ...props }: StyledTextProps) {
  // Define styles for each variant
  const styles = {
    heading: {
      fontFamily: defaultTheme.fonts.heading,
      fontSize: 72,
      fontWeight: 700,
      fill: defaultTheme.colors.text,
    },
    body: {
      fontFamily: defaultTheme.fonts.body,
      fontSize: 42,
      fontWeight: 400,
      fill: defaultTheme.colors.text,
    },
    caption: {
      fontFamily: defaultTheme.fonts.body,
      fontSize: 32,
      fontWeight: 300,
      fill: defaultTheme.colors.textDim,
    },
  };

  // Spread operator {...} merges styles with any custom props
  // Custom props override defaults (e.g., you can still pass fontSize={100})
  return <Txt {...styles[variant]} {...props} />;
}
