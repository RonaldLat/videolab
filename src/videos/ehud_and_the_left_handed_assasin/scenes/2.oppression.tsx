import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, waitFor, waitUntil } from '@motion-canvas/core/lib/flow';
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

  const evilRef = createRef<Txt>();
  const strengthenedRef = createRef<Txt>();
  const oppressedRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  // Solid black background to prevent any transparent flash between scenes
  const blackBg = createRef<Rect>();
  view.add(<Rect ref={blackBg} width="100%" height="100%" fill="#000000" />);

  view.add(
    <>
      <Img ref={sinRef} src={sinImg} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={oppressionRef} src={oppressionImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={eglonRef} src={eglonImg} width={1920} height={1080} scale={1.2} opacity={0} x={100} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.4)'} opacity={0} />

      <Txt ref={evilRef} text="Once again, the Israelites did evil in the eyes of the Lord" fontSize={68} fill="#ffaaaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={strengthenedRef} text="So God strengthened Eglon, king of Moab, against them" fontSize={62} fill="#ffffff" opacity={0} y={360} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={oppressedRef} text="For 18 long years, the Israelites were oppressed" fontSize={70} fill="#ffddaa" opacity={0} y={440} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={verseRef} text="Judges 3:12-14" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // === ONLY 2 MARKERS ===

  // Marker 1: Scene starts here
  yield* waitUntil('scene2_start'); // Place this exactly when you say "Once again, the Israelites..."

  // All animations play in sequence after the scene starts
  // yield* sinRef().opacity(1, 1);
  // yield* sinRef().scale(1.15, 5, easeInOutCubic);
  // yield* evilRef().opacity(1, 1.2);

  yield* all(
    // sinRef().opacity(0, 1.5),
    // oppressionRef().opacity(1, 1.5),
  );
  // yield* oppressionRef().scale(1.1, 6, easeInOutCubic);

  // yield* strengthenedRef().opacity(1, 1.2);
  // yield* oppressedRef().opacity(1, 1.2);

  yield* all(
    eglonRef().opacity(0.9, 1.2),
    overlayRef().opacity(1, 1.2),
    // verseRef().opacity(1, 1.2),
  );
  yield* overlayRef().opacity(0.9, 1.2)
  // yield* waitUntil('ehud'); // Place this exactly when you say "Once again, the Israelites..."

  // Marker 2: Scene ends here
  yield* waitUntil('scene2_end'); // Place this right after "...a man who was left-handed" or the pause before the next section

  // Fade everything out
  yield* all(
    oppressionRef().opacity(0, 0.8),
    eglonRef().opacity(0, 0.8),
    overlayRef().opacity(0, 0.8),
    evilRef().opacity(0, 0.8),
    strengthenedRef().opacity(0, 0.8),
    oppressedRef().opacity(0, 0.8),
    verseRef().opacity(0, 0.8),
  );

  // Hold black for half a second → guarantees smooth transition to next scene
  yield* waitFor(0.5);
});
