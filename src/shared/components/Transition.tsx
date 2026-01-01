// src/components/Transition.tsx
import { Rect } from '@motion-canvas/2d/lib/components';
import { createRef } from '@motion-canvas/core/lib/utils';

export const transitionRef = createRef<Rect>();

export function addTransition(view: any) {
  view.add(
    <Rect
      ref={transitionRef}
      width="100%"
      height="100%"
      fill="#000000"
      opacity={0}
    />
  );
}

export function* fadeTransition(duration = 0.8) {
  yield* transitionRef().opacity(1, duration / 2);
  yield* transitionRef().opacity(0, duration / 2);
}

// Accept any string, but treat 'left'/'right' specially
export function* slideTransition(direction: string = 'right', duration = 1) {
  const startX = direction.toLowerCase() === 'left' ? 1920 : -1920;
  transitionRef().x(startX);
  yield* transitionRef().x(0, duration / 2);
  yield* transitionRef().x(-startX, duration / 2);
}
