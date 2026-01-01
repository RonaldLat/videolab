import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Layout, Rect } from '@motion-canvas/2d/lib/components';
import { all, waitFor, waitUntil } from '@motion-canvas/core/lib/flow';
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

  const welcomeRef = createRef<Txt>();
  const todayRef = createRef<Txt>();
  const buckleRef = createRef<Txt>();

  // Add a full-screen black rectangle at the bottom layer to prevent transparent flashes
  const blackBg = createRef<Rect>();
  view.add(<Rect ref={blackBg} width="100%" height="100%" fill="#000000" />);

  view.add(
    <Layout width={'100%'} height={'100%'}>
      <Img ref={landscapeRef} src={landscape} width={1920} height={1080} scale={1.4} opacity={0} />
      <Img ref={mapRef} src={map} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={parchmentRef} src={parchment} width={1920} height={1080} opacity={0} />
      <Img ref={ehudRef} src={ehudTeaser} width={800} opacity={0} x={400} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.4)'} opacity={0} />

      <Txt ref={titleRef} text={'Ehud the Left-Handed Assassin'} fontFamily={'Georgia'} fontSize={110} fill={'#ffffff'} shadowBlur={30} opacity={0} y={-150} />
      <Txt ref={subtitleRef} text={"Israel's Sneaky Deliverer"} fontFamily={'Georgia'} fontSize={80} fill={'#ffddaa'} shadowBlur={20} opacity={0} y={20} />
      <Txt ref={channelRef} text={'Interesting Bible Stories • Judges 3'} fontFamily={'Arial'} fontSize={50} fill={'#cccccc'} opacity={0} y={150} />

      <Txt ref={welcomeRef} text="Hey everyone, welcome back to Interesting Bible Stories!" fontSize={58} fill="#ffddaa" opacity={0} y={300} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={todayRef} text="Today we're diving into one of the most action-packed tales..." fontSize={55} fill="#ffffff" opacity={0} y={380} fontFamily="Georgia" shadowBlur={15} textAlign="center" maxWidth={1600} />
      <Txt ref={buckleRef} text="Buckle up – it's got stealth, deception, and a shocking twist!" fontSize={52} fill="#ffddaa" opacity={0} y={450} fontFamily="Georgia" shadowBlur={15} textAlign="center" maxWidth={1600} />
    </Layout>
  );

  // === 5 MARKERS – TOTAL ~26 SECONDS ===

  yield* waitUntil('start'); // "Hey everyone..."
  yield* landscapeRef().opacity(1, 1);
  yield* waitUntil('title'); // "Hey everyone..."
    titleRef().opacity(1, 0.8),
  yield* waitUntil('ehud')
  yield* ehudRef().opacity(0.9, 1).to(0, 2);
  titleRef().opacity(1, 2.8),
  yield* landscapeRef().scale(1.2, 5, easeInOutCubic);

  yield* all(
    mapRef().opacity(1, 1.2),
    landscapeRef().opacity(0.3, 1.2),
    parchmentRef().opacity(0.6, 1),
  );
  yield* mapRef().scale(1.1, 4, easeInOutCubic);

  yield* all(
    overlayRef().opacity(1, 0.8),
    titleRef().opacity(1, 0.8),
    titleRef().position.y(-100, 0.8, easeOutExpo),
    subtitleRef().opacity(1, 0.8),
    subtitleRef().position.y(50, 0.8),
    // channelRef().opacity(1, 0.8),
  );

  yield* all(
    // welcomeRef().opacity(1, 0.8),
    // todayRef().opacity(1, 0.8),
    // buckleRef().opacity(1, 0.8),
  );

  yield* waitUntil('intro_end'); // ~26s – right after "...shocking twist!" + short pause

  // Clean fade-out + hold black to prevent gap
  yield* all(
    welcomeRef().opacity(0, 0.8),
    todayRef().opacity(0, 0.8),
    buckleRef().opacity(0, 0.8),
    landscapeRef().opacity(0, 0.8),
    mapRef().opacity(0, 0.8),
    parchmentRef().opacity(0, 0.8),
    overlayRef().opacity(0, 0.8),
    titleRef().opacity(0, 0.8),
    // subtitleRef().opacity(0, 0.8),
    // channelRef().opacity(0, 0.8),
    ehudRef().opacity(0, 0.8),
  );

  // Hold solid black for a moment to ensure smooth transition to next scene
  yield* waitFor(0.5);
});
