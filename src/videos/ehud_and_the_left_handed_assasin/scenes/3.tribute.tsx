import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, waitFor, waitUntil } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

import tributeApproach from '/images/tribute1.jpeg';
import tributeDelivery from '/images/tribute2.jpeg';
import eglonThrone from '/images/elgon_throne.jpeg';
import ehudPortrait from '/images/ehud2.jpeg';

export default makeScene2D(function* (view) {
  const tribute1Ref = createRef<Img>();
  const tribute2Ref = createRef<Img>();
  const eglonRef = createRef<Img>();
  const ehudRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  const criedRef = createRef<Txt>();
  const tributeRef = createRef<Txt>();
  const fatRef = createRef<Txt>();
  const delivererRef = createRef<Txt>();
  const leftHandedRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  const blackBg = createRef<Rect>();
  view.add(<Rect ref={blackBg} width="100%" height="100%" fill="#000000" />);

  view.add(
    <>
      <Img ref={tribute1Ref} src={tributeApproach} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={tribute2Ref} src={tributeDelivery} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={eglonRef} src={eglonThrone} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={ehudRef} src={ehudPortrait} width={900} opacity={0} x={300} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.3)'} opacity={0} />

      <Txt ref={criedRef} text="But the people cried out to the Lord..." fontSize={62} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={tributeRef} text="...and brought heavy tribute to King Eglon" fontSize={60} fill="#ffffff" opacity={0} y={350} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={fatRef} text="Eglon was a very fat man" fontSize={65} fill="#ffaaaa" opacity={0} y={410} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1400} />
      <Txt ref={delivererRef} text="God raised up a deliverer: Ehud, son of Gera" fontSize={62} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={leftHandedRef} text="A left-handed man from the tribe of Benjamin" fontSize={68} fill="#ffffff" opacity={0} y={360} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1600} />
      <Txt ref={verseRef} text="Judges 3:15-17" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // === ONLY 3 MARKERS (very manageable) ===

  yield* waitUntil('scene3_start'); // "Ehud was chosen to deliver the tribute..."

  // First part: tribute approach
  yield* tribute1Ref().opacity(1, 1);
  yield* tribute1Ref().scale(1.15, 5, easeInOutCubic);

  // Ehud reveal
  yield* waitUntil('son of gerah')
  yield* ehudRef().opacity(0.95, 1.2);
  // yield* delivererRef().opacity(1, 1);
  // yield* leftHandedRef().opacity(1, 1);
  // yield* verseRef().opacity(1, 1);

  // yield* criedRef().opacity(1, 1);
  // yield* tributeRef().opacity(1, 1);

  // Transition to delivery + "very fat man"
  // yield* waitUntil('scene3_mid'); // place this around "Eglon was a very fat man"
  // yield* all(
  //   tribute1Ref().opacity(0, 1.2),
  //   tribute2Ref().opacity(1, 1.2),
  // );
  // yield* tribute2Ref().scale(1.1, 5, easeInOutCubic);
  // yield* fatRef().opacity(1, 1);
  // yield* all(
  //   tribute2Ref().opacity(0.4, 1.2),
  //   eglonRef().opacity(1, 1.2),
  //   overlayRef().opacity(1, 1),
  // );


  // End of scene
  yield* waitUntil('scene3_end'); // after "...tribe of Benjamin"

  // Fade out
  yield* all(
    tribute2Ref().opacity(0, 0.8),
    eglonRef().opacity(0, 0.8),
    ehudRef().opacity(0, 0.8),
    overlayRef().opacity(0, 0.8),
    criedRef().opacity(0, 0.8),
    tributeRef().opacity(0, 0.8),
    fatRef().opacity(0, 0.8),
    delivererRef().opacity(0, 0.8),
    leftHandedRef().opacity(0, 0.8),
    verseRef().opacity(0, 0.8),
  );

  yield* waitFor(0.5); // black hold
});
