import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, chain, waitFor } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

// Update these with your downloaded filenames
import trumpetRally from '/images/trumpet_rally.jpeg';      // Ehud blowing shofar
import jordanBattle from '/images/jordan_battle.jpeg';       // Victory at fords
import peaceIsrael from '/images/peace_israel.jpeg';         // Serene land
import finalOverlay from '/images/parchment.jpeg';           // Reuse parchment for conclusion

export default makeScene2D(function* (view) {
  const rallyRef = createRef<Img>();
  const battleRef = createRef<Img>();
  const peaceRef = createRef<Img>();
  const parchmentRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  // Synced narration & conclusion text refs
  const trumpetRef = createRef<Txt>();
  const followRef = createRef<Txt>();
  const victoryRef = createRef<Txt>();
  const peaceRefTxt = createRef<Txt>();
  const lessonRef = createRef<Txt>();
  const ctaRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  view.add(
    <>
      <Img ref={rallyRef} src={trumpetRally} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={battleRef} src={jordanBattle} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={peaceRef} src={peaceIsrael} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={parchmentRef} src={finalOverlay} width={1920} height={1080} opacity={0} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.4)'} opacity={0} />

      {/* Progressive text */}
      <Txt ref={trumpetRef} text="Ehud blew the trumpet in the hill country of Ephraim" fontSize={65} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={followRef} text='"Follow me – the Lord has given Moab into your hands!"' fontSize={70} fill="#ffffff" opacity={0} y={360} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1600} />
      <Txt ref={victoryRef} text="Israel struck down 10,000 Moabites – not one escaped" fontSize={68} fill="#ffaaaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={peaceRefTxt} text="The land had peace for 80 years" fontSize={75} fill="#ffddaa" opacity={0} y={380} fontFamily="Georgia" shadowBlur={40} textAlign="center" maxWidth={1400} />
      <Txt ref={lessonRef} text="God uses unlikely heroes when His people turn to Him" fontSize={70} fill="#ffffff" opacity={0} y={280} fontFamily="Georgia" shadowBlur={35} textAlign="center" maxWidth={1600} />
      <Txt ref={ctaRef} text="Like & Subscribe for more Interesting Bible Stories!" fontSize={65} fill="#ffddaa" opacity={0} y={420} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={verseRef} text="Judges 3:26-30" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // Epic rally open + zoom
  yield* rallyRef().opacity(1, 1.5);
  yield* rallyRef().scale(1.15, 10, easeInOutCubic);

  // Text: trumpet + rallying cry
  yield* all(
    chain(
      trumpetRef().opacity(1, 1.2),
      waitFor(4),
      trumpetRef().opacity(0, 1.2),
    ),
    chain(
      waitFor(1.5),
      followRef().opacity(1, 1.5),
      waitFor(5),
      followRef().opacity(0, 1.2),
    ),
  );

  // Cross-fade to battle
  yield* all(
    rallyRef().opacity(0.3, 1.5),
    battleRef().opacity(1, 1.5),
    overlayRef().opacity(1, 1.2),
  );
  yield* battleRef().scale(1.1, 8, easeInOutCubic);

  // Victory text
  yield* chain(
    victoryRef().opacity(1, 1.5),
    waitFor(4),
    victoryRef().opacity(0, 1.2),
  );

  // Fade to peaceful Israel
  yield* all(
    battleRef().opacity(0, 1.5),
    peaceRef().opacity(1, 1.5),
  );

  // Peace & conclusion text
  yield* all(
    parchmentRef().opacity(0.7, 1.5),
    chain(
      peaceRefTxt().opacity(1, 1.5),
      waitFor(4),
      peaceRefTxt().opacity(0, 1.2),
    ),
    chain(
      waitFor(2),
      lessonRef().opacity(1, 1.5),
      waitFor(6),
      lessonRef().opacity(0, 1.2),
    ),
    chain(
      waitFor(4),
      ctaRef().opacity(1, 1.5),
      waitFor(8), // Hold CTA longer
    ),
    verseRef().opacity(1, 1.2),
  );

  yield* waitFor(6);

  // Gentle final fade
  yield* all(
    peaceRef().opacity(0, 1.5),
    parchmentRef().opacity(0, 1.5),
    overlayRef().opacity(0, 1.5),
    ctaRef().opacity(0, 1.5),
    verseRef().opacity(0, 1),
  );
});
