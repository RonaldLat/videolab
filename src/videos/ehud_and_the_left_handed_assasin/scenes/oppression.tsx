import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, sequence, waitFor } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

import sinImg from '/images/sin_idolatry.jpeg';
import oppressionImg from '/images/oppression.jpeg';
import eglonImg from '/images/elgon.jpeg';

export default makeScene2D(function* (view) {
  const sinRef = createRef<Img>();
  const oppressionRef = createRef<Img>();
  const eglonRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  // On-screen text refs
  const evilRef = createRef<Txt>();
  const strengthenedRef = createRef<Txt>();
  const oppressedRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  view.add(
    <>
      <Img ref={sinRef} src={sinImg} width={1920} height={1080} scale={1.3} opacity={1} />
      <Img ref={oppressionRef} src={oppressionImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={eglonRef} src={eglonImg} width={1920} height={1080} scale={1.2} opacity={0} x={100} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.4)'} opacity={0} />

      {/* Synced narration text */}
      <Txt ref={evilRef} text="Once again, the Israelites did evil in the eyes of the Lord" fontSize={68} fill="#ffaaaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={strengthenedRef} text="So God strengthened Eglon, king of Moab, against them" fontSize={62} fill="#ffffff" opacity={0} y={360} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={oppressedRef} text="For 18 long years, the Israelites were oppressed" fontSize={70} fill="#ffddaa" opacity={0} y={440} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={verseRef} text="Judges 3:12-14" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // Zoom on sin image
  yield* sinRef().scale(1.15, 6, easeInOutCubic);
  yield* evilRef().opacity(1, 1.5);

  // Transition to oppression
  yield* all(
    sinRef().opacity(0, 1.5),
    oppressionRef().opacity(1, 1.5),
  );
  yield* oppressionRef().scale(1.1, 8, easeInOutCubic);

  // Reveal next texts
  yield* sequence(
    0.8,
    strengthenedRef().opacity(1, 1.2),
    oppressedRef().opacity(1, 1.5),
  );

  // Bring in Eglon + verse
  yield* all(
    eglonRef().opacity(0.9, 1.2),
    overlayRef().opacity(1, 1.2),
    verseRef().opacity(1, 1.2),
  );

  yield* waitFor(4);

  // Fade out
  yield* all(
    oppressionRef().opacity(0, 1),
    eglonRef().opacity(0, 1),
    overlayRef().opacity(0, 1),
    evilRef().opacity(0, 1),
    strengthenedRef().opacity(0, 1),
    oppressedRef().opacity(0, 1),
    verseRef().opacity(0, 1),
  );
});
