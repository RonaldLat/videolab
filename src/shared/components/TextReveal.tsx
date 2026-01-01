// src/components/TextReveal.tsx (improved version)
import { Txt } from '@motion-canvas/2d/lib/components';
import { createRef } from '@motion-canvas/core/lib/utils';
import { waitUntil ,waitFor } from '@motion-canvas/core/lib/flow';

export interface TextRevealOptions {
  text: string;
  fontSize?: number;
  fill?: string;
  fontFamily?: string;
  y?: number;
  shadowBlur?: number;
  shadowColor?: string;
  speed?: number;
  holdTime?: number;
  fadeInTime?: number;
  fadeOutTime?: number;
  maxWidth?: number;     // new: control width
  lineHeight?: number;   // new: better line spacing
}

export function* textReveal(
  view: any,
  startMarker: string,
  endMarker: string,
  options: TextRevealOptions
) {
  const {
    text,
    fontSize = 60,               // slightly smaller default for safety
    fill = '#ffddaa',
    fontFamily = 'Georgia',
    y = 0,
    shadowBlur = 40,
    shadowColor = '#000000',
    speed = 0.08,
    holdTime = 5,
    fadeInTime = 0.8,
    fadeOutTime = 1.2,
    maxWidth = 1400,             // tighter than screen width
    lineHeight = 1.4,
  } = options;

  const textRef = createRef<Txt>();

  view.add(
    <Txt
      ref={textRef}
      text={''}
      fontFamily={fontFamily}
      fontSize={fontSize}
      fill={fill}
      shadowBlur={shadowBlur}
      shadowColor={shadowColor}
      y={y}
      textAlign={'center'}
      maxWidth={maxWidth}
      lineWidth={maxWidth}
      lineHeight={lineHeight}
      opacity={0}
    />
  );

  yield* waitUntil(startMarker);
  yield* textRef().opacity(1, fadeInTime);

  let currentText = '';
  for (const char of text) {
    currentText += char;
    textRef().text(currentText);
    yield* waitFor(speed);
  }

  yield* waitFor(holdTime);
  yield* waitUntil(endMarker);
  yield* textRef().opacity(0, fadeOutTime);
}
