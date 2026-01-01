import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, chain, waitFor } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

// Replace these with your actual downloaded filenames
import tributeApproach from '/images/tribute1.jpeg';     // e.g., carriers approaching
import tributeDelivery from '/images/tribute2.jpeg';    // e.g., group delivering
import eglonThrone from '/images/elgon_throne.jpeg';     // Eglon receiving
import ehudPortrait from '/images/ehud2.jpeg';   // Ehud introduction

export default makeScene2D(function*(view) {
  const tribute1Ref = createRef<Img>();
  const tribute2Ref = createRef<Img>();
  const eglonRef = createRef<Img>();
  const ehudRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  // Synced narration text refs
  const criedRef = createRef<Txt>();
  const tributeRef = createRef<Txt>();
  const fatRef = createRef<Txt>();
  const delivererRef = createRef<Txt>();
  const leftHandedRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  view.add(
    <>
      <Img ref={tribute1Ref} src={tributeApproach} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={tribute2Ref} src={tributeDelivery} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={eglonRef} src={eglonThrone} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={ehudRef} src={ehudPortrait} width={900} opacity={0} x={300} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.3)'} opacity={0} />

      {/* On-screen text – lower third, progressive reveal */}
      <Txt ref={criedRef} text="But the people cried out to the Lord..." fontSize={62} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={tributeRef} text="...and brought heavy tribute to King Eglon" fontSize={60} fill="#ffffff" opacity={0} y={350} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={fatRef} text="Eglon was a very fat man" fontSize={65} fill="#ffaaaa" opacity={0} y={410} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1400} />
      <Txt ref={delivererRef} text="God raised up a deliverer: Ehud, son of Gera" fontSize={62} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={leftHandedRef} text="A left-handed man from the tribe of Benjamin" fontSize={68} fill="#ffffff" opacity={0} y={360} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1600} />
      <Txt ref={verseRef} text="Judges 3:15-17" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // Fade in first tribute image + zoom
  yield* tribute1Ref().opacity(1, 1.5);
  yield* tribute1Ref().scale(1.15, 8, easeInOutCubic);

  // Text: cry out + tribute
  yield* all(
    chain(
      criedRef().opacity(1, 1.2),
      waitFor(3),
      criedRef().opacity(0, 1.2),
    ),
    chain(
      waitFor(1.5),
      tributeRef().opacity(1, 1.2),
      waitFor(3.5),
      tributeRef().opacity(0, 1.2),
    ),
  );

  // Cross-fade to delivery scene
  yield* all(
    tribute1Ref().opacity(0, 1.5),
    tribute2Ref().opacity(1, 1.5),
  );
  yield* tribute2Ref().scale(1.1, 6, easeInOutCubic);

  // "Very fat man" text
  yield* chain(
    fatRef().opacity(1, 1.2),
    waitFor(3),
    fatRef().opacity(0, 1.2),
  );

  // Bring in Eglon throne image
  yield* all(
    tribute2Ref().opacity(0.4, 1.5),
    eglonRef().opacity(1, 1.5),
    overlayRef().opacity(1, 1.2),
  );

  // Introduce Ehud + new text
  yield* all(
    ehudRef().opacity(0.95, 1.5),
    chain(
      delivererRef().opacity(1, 1.2),
      waitFor(3),
      delivererRef().opacity(0, 1.2),
    ),
    chain(
      waitFor(1.2),
      leftHandedRef().opacity(1, 1.5),
      waitFor(4),
      leftHandedRef().opacity(0, 1.2),
    ),
    verseRef().opacity(1, 1.2),
  );

  yield* waitFor(3);

  // Smooth fade out
  yield* all(
    tribute2Ref().opacity(0, 1),
    eglonRef().opacity(0, 1),
    ehudRef().opacity(0, 1),
    overlayRef().opacity(0, 1),
    verseRef().opacity(0, 1),
  );
});
