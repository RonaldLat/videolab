import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, chain, waitFor } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

// Update these with your downloaded filenames
import escapeImg from '/images/ehud_escape.jpeg';          // Ehud locking/escaping
import servantsWaiting from '/images/servants_waiting.jpeg'; // Servants outside door
import discoveryImg from '/images/discovery_body.jpeg';      // Servants finding king dead
import palaceExterior from '/images/ehud_fleeing.jpeg';   // Optional Ehud fleeing view

export default makeScene2D(function* (view) {
  const escapeRef = createRef<Img>();
  const waitingRef = createRef<Img>();
  const discoveryRef = createRef<Img>();
  const exteriorRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  // Synced narration text refs
  const locksRef = createRef<Txt>();
  const escapesRef = createRef<Txt>();
  const servantsRef = createRef<Txt>();
  const relievingRef = createRef<Txt>();
  const discoverRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  view.add(
    <>
      <Img ref={escapeRef} src={escapeImg} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={waitingRef} src={servantsWaiting} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={discoveryRef} src={discoveryImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={exteriorRef} src={palaceExterior} width={1920} height={1080} scale={1.2} opacity={0} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.35)'} opacity={0} />

      {/* Progressive text – add humor to the delay */}
      <Txt ref={locksRef} text="Ehud locked the doors from inside..." fontSize={62} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={escapesRef} text="...and escaped through the porch" fontSize={65} fill="#ffffff" opacity={0} y={350} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={servantsRef} text="The servants waited outside, thinking..." fontSize={60} fill="#ffaaaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={relievingRef} text='"He must be relieving himself" (because of the smell)' fontSize={68} fill="#ffddaa" opacity={0} y={380} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1600} />
      <Txt ref={discoverRef} text="Finally, they unlocked the doors – and found their king dead!" fontSize={70} fill="#ffffff" opacity={0} y={420} fontFamily="Georgia" shadowBlur={35} textAlign="center" maxWidth={1500} />
      <Txt ref={verseRef} text="Judges 3:23-25" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // Fade in escape image + zoom for stealth feel
  yield* escapeRef().opacity(1, 1.5);
  yield* escapeRef().scale(1.15, 8, easeInOutCubic);

  // Text: locks + escapes
  yield* all(
    chain(
      locksRef().opacity(1, 1.2),
      waitFor(3),
      locksRef().opacity(0, 1.2),
    ),
    chain(
      waitFor(1.5),
      escapesRef().opacity(1, 1.2),
      waitFor(4),
      escapesRef().opacity(0, 1.2),
    ),
  );

  // Cross-fade to servants waiting
  yield* all(
    escapeRef().opacity(0.4, 1.5),
    waitingRef().opacity(1, 1.5),
    overlayRef().opacity(1, 1.2),
  );

  // Humorous text reveal
  yield* all(
    chain(
      servantsRef().opacity(1, 1.2),
      waitFor(3),
      servantsRef().opacity(0, 1.2),
    ),
    chain(
      waitFor(1.8),
      relievingRef().opacity(1, 1.5),
      waitFor(5),
      relievingRef().opacity(0, 1.2),
    ),
  );

  // Final discovery
  yield* all(
    waitingRef().opacity(0, 1.5),
    discoveryRef().opacity(1, 1.5),
    exteriorRef().opacity(0.6, 1.5), // Optional faint Ehud fleeing in background
    chain(
      discoverRef().opacity(1, 1.5),
      waitFor(4),
      discoverRef().opacity(0, 1.2),
    ),
    verseRef().opacity(1, 1.2),
  );

  yield* waitFor(3);

  // Fade out
  yield* all(
    discoveryRef().opacity(0, 1),
    exteriorRef().opacity(0, 1),
    overlayRef().opacity(0, 1),
    verseRef().opacity(0, 1),
  );
});
