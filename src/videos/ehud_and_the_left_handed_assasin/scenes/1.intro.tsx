import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Layout, Rect } from '@motion-canvas/2d/lib/components';
import { all, chain, sequence, waitFor } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic, easeOutExpo } from '@motion-canvas/core/lib/tweening';

import landscape from '/images/jericho.jpeg';
import map from '/images/map.jpeg';
import parchment from '/images/parchment.jpeg';
import ehudTeaser from '/images/ehud.jpeg';

export default makeScene2D(function* (view) {
  const landscapeRef = createRef<Img>();
  const mapRef = createRef<Img>();
  const parchmentRef = createRef<Img>();
  const ehudRef = createRef<Img>();
  const overlayRef = createRef<Rect>();
  const titleRef = createRef<Txt>();
  const subtitleRef = createRef<Txt>();
  const channelRef = createRef<Txt>();

  // New narration-sync text refs
  const welcomeRef = createRef<Txt>();
  const todayRef = createRef<Txt>();
  const buckleRef = createRef<Txt>();

  view.add(
    <Layout width={'100%'} height={'100%'}>
      <Img ref={landscapeRef} src={landscape} width={1920} height={1080} scale={1.4} opacity={0} />
      <Img ref={mapRef} src={map} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={parchmentRef} src={parchment} width={1920} height={1080} opacity={0} />
      <Img ref={ehudRef} src={ehudTeaser} width={800} opacity={0} x={400} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.4)'} opacity={0} />

      {/* Title text */}
      <Txt ref={titleRef} text={'Ehud the Left-Handed Assassin'} fontFamily={'Georgia'} fontSize={110} fill={'#ffffff'} shadowBlur={30} opacity={0} y={-150} />
      <Txt ref={subtitleRef} text={"Israel's Sneaky Deliverer"} fontFamily={'Georgia'} fontSize={80} fill={'#ffddaa'} shadowBlur={20} opacity={0} y={20} />
      <Txt ref={channelRef} text={'Interesting Bible Stories • Judges 3'} fontFamily={'Arial'} fontSize={50} fill={'#cccccc'} opacity={0} y={150} />

      {/* Narration sync text (lower third) */}
      <Txt ref={welcomeRef} text="Hey everyone, welcome back to Interesting Bible Stories!" fontSize={58} fill="#ffddaa" opacity={0} y={300} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={todayRef} text="Today we're diving into one of the most action-packed tales..." fontSize={55} fill="#ffffff" opacity={0} y={380} fontFamily="Georgia" shadowBlur={15} textAlign="center" maxWidth={1600} />
      <Txt ref={buckleRef} text="Buckle up – it's got stealth, deception, and a shocking twist!" fontSize={52} fill="#ffddaa" opacity={0} y={450} fontFamily="Georgia" shadowBlur={15} textAlign="center" maxWidth={1600} />
    </Layout>
  );

  // 1. Fade in landscape + slow zoom
  yield* landscapeRef().opacity(1, 1.5);
  yield* landscapeRef().scale(1.2, 10, easeInOutCubic);

  // 2. Cross-fade to map
  yield* all(
    mapRef().opacity(1, 2),
    landscapeRef().opacity(0.3, 2),
  );
  yield* mapRef().scale(1.1, 8, easeInOutCubic);

  // 3. Parchment overlay
  yield* parchmentRef().opacity(0.6, 1.5);

  // 4. Ehud teaser
  yield* ehudRef().opacity(0.7, 1.5).to(0, 1.5);

  // 5. Title reveal
  yield* all(
    overlayRef().opacity(1, 1.2),
    titleRef().opacity(1, 1.2),
    titleRef().position.y(-100, 1.2, easeOutExpo),
    subtitleRef().opacity(1, 1.2),
    subtitleRef().position.y(50, 1.2),
    channelRef().opacity(1, 1.2),
  );

  // Narration text sequence
yield* chain(
    welcomeRef().opacity(1, 1.2),
    waitFor(3),
    welcomeRef().opacity(0, 1.2),
  );

  yield* chain(
    waitFor(1.5), // Start "today" line a bit after welcome appears
    todayRef().opacity(1, 1.2),
    waitFor(3.5),
    todayRef().opacity(0, 1.2),
  );

  yield* chain(
    waitFor(3), // Start "buckle up" later
    buckleRef().opacity(1, 1.2),
    waitFor(4),
    buckleRef().opacity(0, 1.5),
  );

  yield* waitFor(5);

  // Fade out everything
  yield* all(
    landscapeRef().opacity(0, 1),
    mapRef().opacity(0, 1),
    parchmentRef().opacity(0, 1),
    ehudRef().opacity(0, 1),
    overlayRef().opacity(0, 1),
    titleRef().opacity(0, 1),
    subtitleRef().opacity(0, 1),
    channelRef().opacity(0, 1),
    welcomeRef().opacity(0, 1),
    todayRef().opacity(0, 1),
    buckleRef().opacity(0, 1),
  );
});
