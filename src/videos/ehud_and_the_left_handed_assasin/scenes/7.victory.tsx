import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, waitFor, waitUntil } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

import trumpetRally from '/images/trumpet_rally.jpeg';
import jordanBattle from '/images/jordan_battle.jpeg';
import peaceIsrael from '/images/peace_israel.jpeg';
import finalOverlay from '/images/parchment.jpeg';
import { textReveal } from '../../../shared/components/TextReveal';

export default makeScene2D(function* (view) {
  const rallyRef = createRef<Img>();
  const battleRef = createRef<Img>();
  const peaceRef = createRef<Img>();
  const parchmentRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  const trumpetRef = createRef<Txt>();
  const followRef = createRef<Txt>();
  const victoryRef = createRef<Txt>();
  const peaceRefTxt = createRef<Txt>();
  const lessonRef = createRef<Txt>();
  const ctaRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  // Solid black background — final safety net for smooth end
  const blackBg = createRef<Rect>();
  view.add(<Rect ref={blackBg} width="100%" height="100%" fill="#000000" />);

  view.add(
    <>
      <Img ref={rallyRef} src={trumpetRally} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={battleRef} src={jordanBattle} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={peaceRef} src={peaceIsrael} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={parchmentRef} src={finalOverlay} width={1920} height={1080} opacity={0} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.4)'} opacity={0} />

      <Txt ref={trumpetRef} text="Ehud blew the trumpet in the hill country of Ephraim" fontSize={65} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={followRef} text='"Follow me – the Lord has given Moab into your hands!"' fontSize={70} fill="#ffffff" opacity={0} y={360} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1600} />
      <Txt ref={victoryRef} text="Israel struck down 10,000 Moabites – not one escaped" fontSize={68} fill="#ffaaaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={peaceRefTxt} text="The land had peace for 80 years" fontSize={75} fill="#ffddaa" opacity={0} y={380} fontFamily="Georgia" shadowBlur={40} textAlign="center" maxWidth={1400} />
      <Txt ref={lessonRef} text="God uses unlikely heroes when His people turn to Him" fontSize={70} fill="#ffffff" opacity={0} y={280} fontFamily="Georgia" shadowBlur={35} textAlign="center" maxWidth={1600} />
      <Txt ref={ctaRef} text="Like & Subscribe for more Interesting Bible Stories!" fontSize={65} fill="#ffddaa" opacity={0} y={420} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={verseRef} text="Judges 3:26-30" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // === ONLY 2 MARKERS — GRAND FINALE ===

  // Marker 1: Start the victory section
  yield* waitUntil('scene7_start'); // "The Victory." or "Ehud escaped to the hill country..."

  // Epic rally
  yield* rallyRef().opacity(1, 1);
  yield* rallyRef().scale(1.15, 5, easeInOutCubic);
  // yield* trumpetRef().opacity(1, 1);
  // yield* followRef().opacity(1, 1.2);

  // Transition to battle
  yield* all(
    rallyRef().opacity(0.3, 1.2),
    battleRef().opacity(1, 1.2),
    overlayRef().opacity(1, 1),
  );
  yield* waitUntil('struck')
  yield* battleRef().scale(1.1, 5, easeInOutCubic);
  // yield* victoryRef().opacity(1, 1);

  // Fade to peaceful Israel
  
  yield* waitUntil('peace')
  yield* all(
    battleRef().opacity(0, 1.2),
    peaceRef().opacity(1, 1.2),
  );
  // yield* parchmentRef().opacity(0.7, 1.2);
  // yield* peaceRefTxt().opacity(1, 1.2);
  // yield* lessonRef().opacity(1, 1.2);
  yield* ctaRef().opacity(1, 1.2);
  // yield* verseRef().opacity(1, 1);

  // Marker 2: End of video
  yield* waitUntil('scene7_end'); // after "see you next time!" — place at the very end of narration

  // Gentle final fade-out (hold CTA longer)
  yield* all(
    peaceRef().opacity(0, 1.2),
    parchmentRef().opacity(0, 1.2),
    overlayRef().opacity(0, 1.2),
    peaceRefTxt().opacity(0, 1),
    lessonRef().opacity(0, 1),
    ctaRef().opacity(0, 1.5), // CTA lingers a bit
    verseRef().opacity(0, 1),
  );

  // Hold black screen at the very end
  yield* waitFor(1);
});
