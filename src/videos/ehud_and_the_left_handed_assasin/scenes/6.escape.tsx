import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, waitFor, waitUntil } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

import escapeImg from '/images/ehud_escape.jpeg';
import servantsWaiting from '/images/servants_waiting.jpeg';
import discoveryImg from '/images/discovery_body.jpeg';
import palaceExterior from '/images/ehud_fleeing.jpeg';

export default makeScene2D(function* (view) {
  const escapeRef = createRef<Img>();
  const waitingRef = createRef<Img>();
  const discoveryRef = createRef<Img>();
  const exteriorRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  const locksRef = createRef<Txt>();
  const escapesRef = createRef<Txt>();
  const servantsRef = createRef<Txt>();
  const relievingRef = createRef<Txt>();
  const discoverRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  // Solid black background — prevents any flash between scenes
  const blackBg = createRef<Rect>();
  view.add(<Rect ref={blackBg} width="100%" height="100%" fill="#000000" />);

  view.add(
    <>
      <Img ref={escapeRef} src={escapeImg} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={waitingRef} src={servantsWaiting} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={discoveryRef} src={discoveryImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={exteriorRef} src={palaceExterior} width={1920} height={1080} scale={1.2} opacity={0} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.35)'} opacity={0} />

      <Txt ref={locksRef} text="Ehud locked the doors from inside..." fontSize={62} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={escapesRef} text="...and escaped through the porch" fontSize={65} fill="#ffffff" opacity={0} y={350} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={servantsRef} text="The servants waited outside, thinking..." fontSize={60} fill="#ffaaaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={relievingRef} text='"He must be relieving himself" (because of the smell)' fontSize={68} fill="#ffddaa" opacity={0} y={380} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1600} />
      <Txt ref={discoverRef} text="Finally, they unlocked the doors – and found their king dead!" fontSize={70} fill="#ffffff" opacity={0} y={420} fontFamily="Georgia" shadowBlur={35} textAlign="center" maxWidth={1500} />
      <Txt ref={verseRef} text="Judges 3:23-25" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // === ONLY 2 MARKERS ===

  // Marker 1: Start the escape sequence
  yield* waitUntil('scene6_start'); // "Ehud locked the doors..." or "Eglon collapsed, dead. Ehud locked..."

  // Stealthy escape visuals
  yield* escapeRef().opacity(1, 1);
  // yield* escapeRef().scale(1.15, 5, easeInOutCubic);
  // yield* locksRef().opacity(1, 1);
  // yield* escapesRef().opacity(1, 1);

  // Cross-fade to servants waiting
  yield* all(
    // escapeRef().opacity(0.4, 1.2),
    waitingRef().opacity(1, 1.2),
    // overlayRef().opacity(1, 1),
  );
  // yield* servantsRef().opacity(1, 1);
  yield* relievingRef().opacity(1, 1.2);

  // Final discovery
  yield* all(
    // waitingRef().opacity(0, 1.2),
    // discoveryRef().opacity(1, 1.2),
    // exteriorRef().opacity(0.6, 1.2), // faint fleeing background
  );
  // yield* discoverRef().opacity(1, 1);
  // yield* verseRef().opacity(1, 1);

  // Marker 2: End this section
  yield* waitUntil('scene6_end'); // right after "Ehud was long gone!" or pause before "The Victory"

  // Fade-out
  yield* all(
    // discoveryRef().opacity(0, 0.8),
    exteriorRef().opacity(0, 0.8),
    overlayRef().opacity(0, 0.8),
    locksRef().opacity(0, 0.8),
    // escapesRef().opacity(0, 0.8),
    // servantsRef().opacity(0, 0.8),
    // relievingRef().opacity(0, 0.8),
    // discoverRef().opacity(0, 0.8),
    verseRef().opacity(0, 0.8),
  );

  // Hold black for smooth transition
  yield* waitFor(0.5);
});
