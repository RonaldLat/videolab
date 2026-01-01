import { makeScene2D, Txt, Rect } from '@motion-canvas/2d';
import {
  createRef,
  all,
  easeOutCubic,
  easeInOutCubic,
} from '@motion-canvas/core';
import { waitFor } from '@motion-canvas/core/lib/flow';

export default makeScene2D(function* (view) {
  /**
   * BACKGROUND
   */
  const bg = new Rect({
    width: view.width(),
    height: view.height(),
    fill: '#020617', // dark background
  });
  view.add(bg);

  /**
   * TITLE
   */
  const title = createRef<Txt>();
  view.add(
    <Txt
      ref={title}
      fontSize={100}
      fill="white"
      textAlign="center"
      fontFamily="Inter"
    />
  );

  title().text('How To Build Consistency');
  title().position(view.width() / 2, view.height() / 2 - 200);
  title().opacity(0);
  title().scale(0.9);

  yield* all(
    bg.fill('#0f172a', 2),
    title().opacity(1, 1),
    title().scale(1, 1, easeOutCubic),
  );

  yield* waitFor(1.5);

  /**
   * CONTENT TEXT (REUSED FOR ALL POINTS)
   */
  const content = createRef<Txt>();
  view.add(
    <Txt
      ref={content}
      fontSize={56}
      fill="#e5e7eb"
      textAlign="center"
      fontFamily="Inter"
      lineHeight={72}
      width={1200}
    />
  );

  content().position(view.width() / 2, view.height() / 2 + 50);
  content().opacity(0);
  content().y(content().y() + 40);

  /**
   * HELPER FUNCTION
   * Shows one point cleanly
   */
  function* showPoint(text: string) {
    content().text(text);

    yield* all(
      content().opacity(1, 0.6),
      content().y(content().y() - 40, 0.6, easeOutCubic),
    );

    yield* waitFor(2.8);

    yield* all(
      content().opacity(0, 0.5),
      content().y(content().y() + 40, 0.5, easeInOutCubic),
    );
  }

  /**
   * POINTS
   */
  yield* showPoint(
    '1. Set clear, achievable goals.\nStart small and break big goals into steps.'
  );

  yield* showPoint(
    '2. Create a routine.\nConsistency grows when actions become habits.'
  );

  yield* showPoint(
    '3. Start small.\nFocus on one or two habits at a time.'
  );

  yield* showPoint(
    '4. Make it enjoyable.\nYou stick with what you enjoy.'
  );

  yield* showPoint(
    '5. Track your progress.\nSeeing progress builds motivation.'
  );

  yield* showPoint(
    '6. Use reminders.\nOut of sight is out of mind.'
  );

  yield* showPoint(
    '7. Set realistic expectations.\nSmall wins keep you moving.'
  );

  yield* showPoint(
    '8. Be patient with yourself.\nConsistency takes time.'
  );

  /**
   * END
   */
  yield* all(
    title().opacity(0, 1),
    bg.fill('#020617', 1),
  );
});
