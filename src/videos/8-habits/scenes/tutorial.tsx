import { makeScene2D } from '@motion-canvas/2d';
import { theme } from '../../../shared/themes/brand';
import { FeatureCard } from '../../../shared/components/FeatureCard';
import { TitleCard } from '../../../shared/components/TitleCard';
import { createRef } from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  view.fill(theme.colors.background);
  
  const title = createRef<TitleCard>();
  const card1 = createRef<FeatureCard>();
  const card2 = createRef<FeatureCard>();
  
  view.add(
    <>
      <TitleCard ref={title} title="My New Video" />
      <FeatureCard ref={card1} icon="🎯" title="Point 1" description='Isnt this how all programmers should be creating videos' />
      <FeatureCard ref={card2} icon="🚀" title="Point 2" />
    </>
  );
  
  yield* title().animateIn();
  yield* card1().slideIn(-200);
  yield* card2().slideIn(200);
});
