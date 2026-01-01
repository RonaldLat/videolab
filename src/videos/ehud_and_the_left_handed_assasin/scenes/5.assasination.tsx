import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, waitFor, waitUntil } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

import chamberImg from '/images/private_chamber.jpeg';
import messageImg from '/images/message_from_god.png';
import thrustImg from '/images/thrust_side.jpeg';
import collapseImg from '/images/elgon_collapse.jpeg';
import { fadeTransition } from '../../../shared/components/Transition';
import { slideTransition } from '@motion-canvas/core';
import { textReveal } from '../../../shared/components/TextReveal';

export default makeScene2D(function* (view) {
  const chamberRef = createRef<Img>();
  const messageRef = createRef<Img>();
  const thrustRef = createRef<Img>();
  const collapseRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  const aloneRef = createRef<Txt>();
  const messageRefTxt = createRef<Txt>();
  const risesRef = createRef<Txt>();
  const thrustRefTxt = createRef<Txt>();
  const sinksRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  const blackBg = createRef<Rect>();
  view.add(<Rect ref={blackBg} width="100%" height="100%" fill="#000000" />);

  view.add(
    <>
      <Img ref={chamberRef} src={chamberImg} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={messageRef} src={messageImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={thrustRef} src={thrustImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={collapseRef} src={collapseImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.4)'} opacity={0} />

      <Txt ref={aloneRef} text="Ehud alone with King Eglon in the private upper chamber" fontSize={62} fill="#ffddaa" opacity={0} y={300} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1600} />
      <Txt ref={messageRefTxt} text='"I have a message from God for you"' fontSize={75} fill="#ffffff" opacity={0} y={360} fontFamily="Georgia" shadowBlur={35} textAlign="center" maxWidth={1400} />
      <Txt ref={risesRef} text="The king rose from his throne..." fontSize={65} fill="#ffaaaa" opacity={0} y={420} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={thrustRefTxt} text="Ehud reached with his left hand, drew the sword..." fontSize={68} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={sinksRef} text="...and thrust it into Eglon's belly – the handle sank in!" fontSize={70} fill="#ffffff" opacity={0} y={380} fontFamily="Georgia" shadowBlur={40} textAlign="center" maxWidth={1600} />
      <Txt ref={verseRef} text="Judges 3:20-22" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // === 3 MARKERS — FULL CONTROL ===

  yield* waitUntil('scene5_start'); // "Ehud approached..." or "I have a message from God..."

  yield* chamberRef().opacity(1, 1);
  yield* chamberRef().scale(1.15, 5, easeInOutCubic);
  // yield* aloneRef().opacity(1, 1.2);

  yield* all(
    chamberRef().opacity(0.3, 1.2),
    messageRef().opacity(1, 1.2),
  );
  yield* waitUntil('message')
  // yield* messageRefTxt().opacity(1, 1.5);
  // yield* risesRef().opacity(1, 1.2);

  yield* waitUntil('thrust_reveal'); // "Ehud reached with his left hand..."

  yield* all(
    // messageRef().opacity(0, 1.2),
    thrustRef().opacity(1, 1.2),
    overlayRef().opacity(1, 1),
  );
  yield* thrustRef().scale(1.1, 5, easeInOutCubic); // zoom completes even if marker is late
  // yield* thrustRefTxt().opacity(1, 1.2);
  // yield* sinksRef().opacity(1, 1.5);
  // yield* verseRef().opacity(1, 1);
  yield* collapseRef().opacity(0.8, 1.2);

  // This marker can be placed AS LATE AS YOU WANT
  yield* waitUntil('scene5_end'); // place this wherever you want the scene to end
  // yield* fadeTransition(1);  // smooth fade to black and back
// yield* slideTransition('right', 1.2);
  // Fade out only when marker is hit
  yield* all(
    thrustRef().opacity(0, 0.8),
    collapseRef().opacity(0, 0.8),
    overlayRef().opacity(0, 0.8),
    // aloneRef().opacity(0, 0.8),
    messageRefTxt().opacity(0, 0.8),
    risesRef().opacity(0, 0.8),
    thrustRefTxt().opacity(0, 0.8),
    sinksRef().opacity(0, 0.8),
    verseRef().opacity(0, 0.8),
  );

  yield* waitFor(0.5); // black hold
});
