import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, chain, waitFor } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

// Update these paths with your downloaded filenames
import swordCraft from '/images/sword_crafting.jpeg';      // e.g., forging scene
import hiddenDagger from '/images/hidden_dagger.jpeg';      // Ehud strapping sword
import approachPalace from '/images/approach_palace.jpeg';  // Ehud walking toward palace
import ehudCloseup from '/images/ehud_closeup.jpeg';         // Optional close-up portrait

export default makeScene2D(function* (view) {
  const craftRef = createRef<Img>();
  const hiddenRef = createRef<Img>();
  const approachRef = createRef<Img>();
  const closeupRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  // Synced narration text refs
  const craftedRef = createRef<Txt>();
  const lengthRef = createRef<Txt>();
  const rightThighRef = createRef<Txt>();
  const advantageRef = createRef<Txt>();
  const secretRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  view.add(
    <>
      <Img ref={craftRef} src={swordCraft} width={1920} height={1080} scale={1.4} opacity={0} />
      <Img ref={hiddenRef} src={hiddenDagger} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={approachRef} src={approachPalace} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={closeupRef} src={ehudCloseup} width={900} opacity={0} x={300} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.35)'} opacity={0} />

      {/* Progressive on-screen text */}
      <Txt ref={craftedRef} text="Ehud crafted a double-edged sword..." fontSize={65} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={lengthRef} text="...about a cubit long (18 inches)" fontSize={60} fill="#ffffff" opacity={0} y={350} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={rightThighRef} text="He strapped it under his clothes on his RIGHT thigh" fontSize={68} fill="#ffaaaa" opacity={0} y={410} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={advantageRef} text="Left-handed advantage: Guards would check the left side" fontSize={58} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={secretRef} text='"I have a secret message for the king"' fontSize={70} fill="#ffffff" opacity={0} y={380} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1400} />
      <Txt ref={verseRef} text="Judges 3:16-20" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // Fade in crafting image + dramatic zoom
  yield* craftRef().opacity(1, 1.5);
  yield* craftRef().scale(1.25, 10, easeInOutCubic);

  // Text: crafting + length
  yield* all(
    chain(
      craftedRef().opacity(1, 1.2),
      waitFor(3.5),
      craftedRef().opacity(0, 1.2),
    ),
    chain(
      waitFor(1.8),
      lengthRef().opacity(1, 1.2),
      waitFor(4),
      lengthRef().opacity(0, 1.2),
    ),
  );

  // Cross-fade to hiding the dagger
  yield* all(
    craftRef().opacity(0, 1.5),
    hiddenRef().opacity(1, 1.5),
  );
  yield* hiddenRef().scale(1.15, 8, easeInOutCubic);

  // Text: right thigh + advantage
  yield* all(
    chain(
      rightThighRef().opacity(1, 1.5),
      waitFor(4),
      rightThighRef().opacity(0, 1.2),
    ),
    chain(
      waitFor(2),
      advantageRef().opacity(1, 1.2),
      waitFor(4.5),
      advantageRef().opacity(0, 1.2),
    ),
  );

  // Transition to approaching palace
  yield* all(
    hiddenRef().opacity(0.4, 1.5),
    approachRef().opacity(1, 1.5),
    overlayRef().opacity(1, 1.2),
  );

  // Secret message text + optional Ehud close-up
  yield* all(
    closeupRef().opacity(0.9, 1.5),
    chain(
      secretRef().opacity(1, 1.5),
      waitFor(4),
      secretRef().opacity(0, 1.2),
    ),
    verseRef().opacity(1, 1.2),
  );

  yield* waitFor(3);

  // Fade out everything
  yield* all(
    approachRef().opacity(0, 1),
    hiddenRef().opacity(0, 1),
    closeupRef().opacity(0, 1),
    overlayRef().opacity(0, 1),
    verseRef().opacity(0, 1),
  );
});
