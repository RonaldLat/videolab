import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, waitFor, waitUntil } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

import swordCraft from '/images/sword_crafting.jpeg';
import hiddenDagger from '/images/hidden_dagger.jpeg';
import approachPalace from '/images/approach_palace.jpeg';
import ehudCloseup from '/images/ehud_closeup.jpeg';

export default makeScene2D(function* (view) {
  const craftRef = createRef<Img>();
  const hiddenRef = createRef<Img>();
  const approachRef = createRef<Img>();
  const closeupRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  const craftedRef = createRef<Txt>();
  const lengthRef = createRef<Txt>();
  const rightThighRef = createRef<Txt>();
  const advantageRef = createRef<Txt>();
  const secretRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  // Solid black background — prevents any flash/gap between scenes
  const blackBg = createRef<Rect>();
  view.add(<Rect ref={blackBg} width="100%" height="100%" fill="#000000" />);

  view.add(
    <>
      <Img ref={craftRef} src={swordCraft} width={1920} height={1080} scale={1.4} opacity={0} />
      <Img ref={hiddenRef} src={hiddenDagger} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={approachRef} src={approachPalace} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={closeupRef} src={ehudCloseup} width={900} opacity={0} x={300} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.35)'} opacity={0} />

      <Txt ref={craftedRef} text="Ehud crafted a double-edged sword..." fontSize={65} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1500} />
      <Txt ref={lengthRef} text="...about a cubit long (18 inches)" fontSize={60} fill="#ffffff" opacity={0} y={350} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={rightThighRef} text="He strapped it under his clothes on his RIGHT thigh" fontSize={68} fill="#ffaaaa" opacity={0} y={410} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={advantageRef} text="Left-handed advantage: Guards would check the left side" fontSize={58} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={20} textAlign="center" maxWidth={1600} />
      <Txt ref={secretRef} text='"I have a secret message for the king"' fontSize={70} fill="#ffffff" opacity={0} y={380} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1400} />
      <Txt ref={verseRef} text="Judges 3:16-20" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // === ONLY 2 MARKERS ===

  // Marker 1: Begin Ehud's plan section
  yield* waitUntil('scene4_start'); // "Ehud's Plan." or "But he had a secret plan."

  // All animations play in a smooth, pre-designed sequence
  yield* craftRef().opacity(1, 1);
  yield* craftRef().scale(1.25, 5, easeInOutCubic);
  // yield* craftedRef().opacity(1, 1);
  // yield* lengthRef().opacity(1, 1);

  yield* all(
    craftRef().opacity(0, 1.2),
    hiddenRef().opacity(1, 1.2),
  );
  yield* waitUntil('hide'); // "Ehud's Plan." or "But he had a secret plan."
  yield* hiddenRef().scale(1.15, 5, easeInOutCubic);
  // yield* rightThighRef().opacity(1, 1);
  yield* waitUntil('advantage'); // "Ehud's Plan." or "But he had a secret plan."
  // yield* advantageRef().opacity(1, 1);

  // yield* all(
  //   hiddenRef().opacity(0.4, 1.2),
  //   approachRef().opacity(1, 1.2),
  //   overlayRef().opacity(1, 1),
  // );
  // yield* closeupRef().opacity(0.9, 1);
  // yield* secretRef().opacity(1, 1);
  // yield* verseRef().opacity(1, 1);

  // Marker 2: End this section
  yield* waitUntil('scene4_end'); // pause after "I have a secret message for the king" or before the private audience

  // Clean fade-out
  yield* all(
    approachRef().opacity(0, 0.8),
    hiddenRef().opacity(0, 0.8),
    closeupRef().opacity(0, 0.8),
    overlayRef().opacity(0, 0.8),
    // craftedRef().opacity(0, 0.8),
    // lengthRef().opacity(0, 0.8),
    // rightThighRef().opacity(0, 0.8),
    // advantageRef().opacity(0, 0.8),
    // secretRef().opacity(0, 0.8),
    // verseRef().opacity(0, 0.8),
  );

  // Hold black for smooth transition
  // yield* waitFor(0.5);
});
