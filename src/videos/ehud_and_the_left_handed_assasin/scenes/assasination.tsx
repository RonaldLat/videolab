import { makeScene2D } from '@motion-canvas/2d/lib/scenes';
import { Img, Txt, Rect } from '@motion-canvas/2d/lib/components';
import { all, chain, waitFor } from '@motion-canvas/core/lib/flow';
import { createRef } from '@motion-canvas/core/lib/utils';
import { easeInOutCubic } from '@motion-canvas/core/lib/tweening';

// Update these with your downloaded filenames
import chamberImg from '/images/private_chamber.jpeg';      // Audience setup
import messageImg from '/images/message_from_god.png';      // "Message from God" moment
import thrustImg from '/images/thrust_side.jpeg';            // Tasteful thrust (main climax)
import collapseImg from '/images/elgon_collapse.jpeg';       // Optional collapse layer

export default makeScene2D(function* (view) {
  const chamberRef = createRef<Img>();
  const messageRef = createRef<Img>();
  const thrustRef = createRef<Img>();
  const collapseRef = createRef<Img>();
  const overlayRef = createRef<Rect>();

  // Synced narration text refs
  const aloneRef = createRef<Txt>();
  const messageRefTxt = createRef<Txt>();
  const risesRef = createRef<Txt>();
  const thrustRefTxt = createRef<Txt>();
  const sinksRef = createRef<Txt>();
  const verseRef = createRef<Txt>();

  view.add(
    <>
      <Img ref={chamberRef} src={chamberImg} width={1920} height={1080} scale={1.3} opacity={0} />
      <Img ref={messageRef} src={messageImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={thrustRef} src={thrustImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Img ref={collapseRef} src={collapseImg} width={1920} height={1080} scale={1.2} opacity={0} />
      <Rect ref={overlayRef} width={'100%'} height={'100%'} fill={'rgba(0,0,0,0.4)'} opacity={0} />

      {/* Progressive dramatic text */}
      <Txt ref={aloneRef} text="Ehud alone with King Eglon in the private upper chamber" fontSize={62} fill="#ffddaa" opacity={0} y={300} fontFamily="Georgia" shadowBlur={25} textAlign="center" maxWidth={1600} />
      <Txt ref={messageRefTxt} text='"I have a message from God for you"' fontSize={75} fill="#ffffff" opacity={0} y={360} fontFamily="Georgia" shadowBlur={35} textAlign="center" maxWidth={1400} />
      <Txt ref={risesRef} text="The king rose from his throne..." fontSize={65} fill="#ffaaaa" opacity={0} y={420} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={thrustRefTxt} text="Ehud reached with his left hand, drew the sword..." fontSize={68} fill="#ffddaa" opacity={0} y={280} fontFamily="Georgia" shadowBlur={30} textAlign="center" maxWidth={1500} />
      <Txt ref={sinksRef} text="...and thrust it into Eglon's belly – the handle sank in!" fontSize={70} fill="#ffffff" opacity={0} y={380} fontFamily="Georgia" shadowBlur={40} textAlign="center" maxWidth={1600} />
      <Txt ref={verseRef} text="Judges 3:20-22" fontSize={50} fill="#cccccc" opacity={0} y={480} fontFamily="Arial" />
    </>
  );

  // Fade in chamber + slow zoom for tension
  yield* chamberRef().opacity(1, 1.5);
  yield* chamberRef().scale(1.15, 8, easeInOutCubic);

  // Text: alone in chamber
  yield* chain(
    aloneRef().opacity(1, 1.2),
    waitFor(3),
    aloneRef().opacity(0, 1.2),
  );

  // Cross-fade to "message" moment
  yield* all(
    chamberRef().opacity(0.3, 1.5),
    messageRef().opacity(1, 1.5),
  );

  // Dramatic text reveal
  yield* all(
    chain(
      messageRefTxt().opacity(1, 1.5),
      waitFor(4),
      messageRefTxt().opacity(0, 1.2),
    ),
    chain(
      waitFor(1.5),
      risesRef().opacity(1, 1.2),
      waitFor(4),
      risesRef().opacity(0, 1.2),
    ),
  );

  // Build to climax – thrust image
  yield* all(
    messageRef().opacity(0, 1.5),
    thrustRef().opacity(1, 1.5),
    overlayRef().opacity(1, 1.2),
  );
  yield* thrustRef().scale(1.1, 6, easeInOutCubic);

  // Intense text
  yield* all(
    chain(
      thrustRefTxt().opacity(1, 1.5),
      waitFor(4),
      thrustRefTxt().opacity(0, 1.2),
    ),
    chain(
      waitFor(1.8),
      sinksRef().opacity(1, 1.5),
      waitFor(5),
      sinksRef().opacity(0, 1.2),
    ),
    verseRef().opacity(1, 1.2),
  );

  // Optional collapse layer for final beat
  yield* collapseRef().opacity(0.8, 1.5);

  yield* waitFor(4);

  // Dramatic fade out
  yield* all(
    thrustRef().opacity(0, 1.2),
    collapseRef().opacity(0, 1.2),
    overlayRef().opacity(0, 1.2),
    verseRef().opacity(0, 1),
  );
});
