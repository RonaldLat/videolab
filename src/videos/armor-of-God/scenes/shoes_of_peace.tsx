// src/scenes/armorOfGod.tsx - COMPLETE SINGLE FILE VERSION (if you prefer this over separate files)
import {makeScene2D, Circle, Rect, Txt, Line, Polygon} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  // Color palette
  const bgDark = '#1a1a2e';
  const primaryRed = '#e63946';
  const accentBlue = '#a8dadc';
  const textWhite = '#f1faee';
  const accentOrange = '#f4a261';

  // ==================== TITLE SCENE ====================
  view.fill(bgDark);
  
  const titleText = createRef<Txt>();
  const subtitleText = createRef<Txt>();
  const verseText = createRef<Txt>();
  const shieldLine1 = createRef<Line>();
  const shieldLine2 = createRef<Line>();
  const shieldLine3 = createRef<Line>();

  view.add(
    <>
      {/* Shield Icon using Lines */}
      <Line
        ref={shieldLine1}
        points={[[-80, -80], [80, -80]]}
        y={-150}
        stroke={primaryRed}
        lineWidth={6}
        opacity={0}
        scale={0.5}
      />
      <Line
        ref={shieldLine2}
        points={[[80, -80], [80, 0], [0, 40]]}
        y={-150}
        stroke={primaryRed}
        lineWidth={6}
        opacity={0}
        scale={0.5}
      />
      <Line
        ref={shieldLine3}
        points={[[0, 40], [-80, 0], [-80, -80]]}
        y={-150}
        stroke={primaryRed}
        lineWidth={6}
        opacity={0}
        scale={0.5}
      />

      {/* Title */}
      <Txt
        ref={titleText}
        text="PUTTING ON THE"
        fontSize={60}
        fontWeight={700}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={textWhite}
        y={-50}
        opacity={0}
      />
      
      <Txt
        ref={subtitleText}
        text="ARMOR OF GOD"
        fontSize={72}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={primaryRed}
        y={20}
        opacity={0}
      />

      <Txt
        ref={verseText}
        text="My Daily Routine with Jesus"
        fontSize={38}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={accentBlue}
        y={90}
        opacity={0}
      />
    </>
  );

  yield* all(
    shieldLine1().opacity(1, 0.8),
    shieldLine1().scale(1, 0.8),
    shieldLine2().opacity(1, 0.8),
    shieldLine2().scale(1, 0.8),
    shieldLine3().opacity(1, 0.8),
    shieldLine3().scale(1, 0.8),
    titleText().opacity(1, 0.6).wait(0.2),
    subtitleText().opacity(1, 0.6).wait(0.4),
    verseText().opacity(1, 0.6).wait(0.6),
  );

  yield* waitFor(2);

  yield* all(
    shieldLine1().opacity(0, 0.5),
    shieldLine2().opacity(0, 0.5),
    shieldLine3().opacity(0, 0.5),
    titleText().opacity(0, 0.5),
    subtitleText().opacity(0, 0.5),
    verseText().opacity(0, 0.5),
  );

  view.removeChildren();

  // ==================== BELT OF TRUTH ====================
  const beltTitle = createRef<Txt>();
  const beltSubtitle = createRef<Txt>();
  const beltIcon = createRef<Rect>();
  const buckle = createRef<Rect>();
  const checkpoint1 = createRef<Txt>();
  const checkbox1 = createRef<Rect>();
  const checkpoint2 = createRef<Txt>();
  const checkbox2 = createRef<Rect>();

  view.add(
    <>
      <Txt
        ref={beltTitle}
        text="BELT OF TRUTH"
        fontSize={64}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={primaryRed}
        y={-300}
        x={-500}
      />
      
      <Txt
        ref={beltSubtitle}
        text="I speak the truth and believe God's Word!"
        fontSize={32}
        fontStyle="italic"
        fontFamily="Merriweather, Georgia, serif"
        fill={textWhite}
        y={-240}
        opacity={0}
      />

      {/* Belt Icon */}
      <Rect
        ref={beltIcon}
        width={200}
        height={40}
        fill={accentOrange}
        stroke={primaryRed}
        lineWidth={4}
        y={-100}
        opacity={0}
        scale={0.5}
      />

      <Rect
        ref={buckle}
        width={60}
        height={50}
        fill={accentOrange}
        stroke={primaryRed}
        lineWidth={4}
        y={-100}
        opacity={0}
        scale={0.5}
      />

      {/* Checkpoints */}
      <Rect
        ref={checkbox1}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-400}
        y={50}
        opacity={0}
      />
      
      <Txt
        ref={checkpoint1}
        text="✓ I will tell the truth today"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-230}
        y={50}
        opacity={0}
      />

      <Rect
        ref={checkbox2}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-400}
        y={120}
        opacity={0}
      />
      
      <Txt
        ref={checkpoint2}
        text="✓ I will remember that God's Word is always true"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-80}
        y={120}
        opacity={0}
      />
    </>
  );

  yield* beltTitle().x(0, 0.8);
  yield* beltSubtitle().opacity(1, 0.6);
  yield* all(
    beltIcon().opacity(1, 0.5),
    beltIcon().scale(1, 0.5),
    buckle().opacity(1, 0.5),
    buckle().scale(1, 0.5),
  );
  
  yield* waitFor(0.5);
  
  yield* all(
    checkbox1().opacity(1, 0.4),
    checkpoint1().opacity(1, 0.4),
  );
  
  yield* waitFor(0.3);
  
  yield* all(
    checkbox2().opacity(1, 0.4),
    checkpoint2().opacity(1, 0.4),
  );

  yield* waitFor(2);

  yield* all(
    beltTitle().opacity(0, 0.5),
    beltSubtitle().opacity(0, 0.5),
    beltIcon().opacity(0, 0.5),
    buckle().opacity(0, 0.5),
    checkbox1().opacity(0, 0.5),
    checkpoint1().opacity(0, 0.5),
    checkbox2().opacity(0, 0.5),
    checkpoint2().opacity(0, 0.5),
  );

  view.removeChildren();

  // ==================== BREASTPLATE OF RIGHTEOUSNESS ====================
  const breastTitle = createRef<Txt>();
  const breastSubtitle = createRef<Txt>();
  const breastplate = createRef<Polygon>();
  const breastCheck = createRef<Txt>();
  const breastBox = createRef<Rect>();

  view.add(
    <>
      <Txt
        ref={breastTitle}
        text="BREASTPLATE OF RIGHTEOUSNESS"
        fontSize={56}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={primaryRed}
        y={-300}
        opacity={0}
      />
      
      <Txt
        ref={breastSubtitle}
        text="I do what is right in God's eyes!"
        fontSize={32}
        fontStyle="italic"
        fontFamily="Merriweather, Georgia, serif"
        fill={textWhite}
        y={-240}
        opacity={0}
      />

      {/* Breastplate - Hexagon */}
      <Polygon
        ref={breastplate}
        sides={6}
        size={140}
        stroke={primaryRed}
        lineWidth={5}
        fill={`${primaryRed}40`}
        y={-80}
        opacity={0}
        scale={0.5}
      />

      <Rect
        ref={breastBox}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-450}
        y={80}
        opacity={0}
      />
      
      <Txt
        ref={breastCheck}
        text="✓ I will choose what is good, even when it's hard"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-80}
        y={80}
        opacity={0}
      />
    </>
  );

  yield* all(
    breastTitle().opacity(1, 0.6),
    breastSubtitle().opacity(1, 0.6).wait(0.2),
  );
  
  yield* all(
    breastplate().opacity(1, 0.6),
    breastplate().scale(1, 0.6),
  );
  
  yield* waitFor(0.5);
  
  yield* all(
    breastBox().opacity(1, 0.4),
    breastCheck().opacity(1, 0.4),
  );

  yield* waitFor(2.5);

  yield* all(
    breastTitle().opacity(0, 0.5),
    breastSubtitle().opacity(0, 0.5),
    breastplate().opacity(0, 0.5),
    breastBox().opacity(0, 0.5),
    breastCheck().opacity(0, 0.5),
  );

  view.removeChildren();

  // ==================== SHOES OF PEACE ====================
  const shoesTitle = createRef<Txt>();
  const shoesSubtitle = createRef<Txt>();
  const shoe1 = createRef<Circle>();
  const shoe2 = createRef<Circle>();
  const shoesCheck1 = createRef<Txt>();
  const shoesBox1 = createRef<Rect>();
  const shoesCheck2 = createRef<Txt>();
  const shoesBox2 = createRef<Rect>();

  view.add(
    <>
      <Txt
        ref={shoesTitle}
        text="SHOES OF PEACE"
        fontSize={64}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={primaryRed}
        y={-300}
        opacity={0}
      />
      
      <Txt
        ref={shoesSubtitle}
        text="I bring peace wherever I go!"
        fontSize={32}
        fontStyle="italic"
        fontFamily="Merriweather, Georgia, serif"
        fill={textWhite}
        y={-240}
        opacity={0}
      />

      {/* Shoes */}
      <Circle
        ref={shoe1}
        width={120}
        height={80}
        fill={accentOrange}
        stroke={primaryRed}
        lineWidth={4}
        x={-70}
        y={-80}
        opacity={0}
      />

      <Circle
        ref={shoe2}
        width={120}
        height={80}
        fill={accentOrange}
        stroke={primaryRed}
        lineWidth={4}
        x={70}
        y={-80}
        opacity={0}
      />

      <Rect
        ref={shoesBox1}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-400}
        y={50}
        opacity={0}
      />
      
      <Txt
        ref={shoesCheck1}
        text="✓ I will be kind and forgiving"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-200}
        y={50}
        opacity={0}
      />

      <Rect
        ref={shoesBox2}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-400}
        y={120}
        opacity={0}
      />
      
      <Txt
        ref={shoesCheck2}
        text="✓ I will be ready to share God's love with others"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-50}
        y={120}
        opacity={0}
      />
    </>
  );

  yield* all(
    shoesTitle().opacity(1, 0.6),
    shoesSubtitle().opacity(1, 0.6).wait(0.2),
  );
  
  yield* all(
    shoe1().opacity(1, 0.5),
    shoe1().x(-90, 0.5),
    shoe2().opacity(1, 0.5).wait(0.2),
    shoe2().x(90, 0.5).wait(0.2),
  );
  
  yield* all(
    shoesBox1().opacity(1, 0.4),
    shoesCheck1().opacity(1, 0.4),
  );
  
  yield* waitFor(0.3);
  
  yield* all(
    shoesBox2().opacity(1, 0.4),
    shoesCheck2().opacity(1, 0.4),
  );

  yield* waitFor(2);

  yield* all(
    shoesTitle().opacity(0, 0.5),
    shoesSubtitle().opacity(0, 0.5),
    shoe1().opacity(0, 0.5),
    shoe2().opacity(0, 0.5),
    shoesBox1().opacity(0, 0.5),
    shoesCheck1().opacity(0, 0.5),
    shoesBox2().opacity(0, 0.5),
    shoesCheck2().opacity(0, 0.5),
  );

  view.removeChildren();

  // ==================== HELMET OF SALVATION ====================
  const helmetTitle = createRef<Txt>();
  const helmetSubtitle = createRef<Txt>();
  const helmet = createRef<Circle>();
  const helmetBase = createRef<Rect>();
  const helmetCheck1 = createRef<Txt>();
  const helmetBox1 = createRef<Rect>();
  const helmetCheck2 = createRef<Txt>();
  const helmetBox2 = createRef<Rect>();

  view.add(
    <>
      <Txt
        ref={helmetTitle}
        text="HELMET OF SALVATION"
        fontSize={64}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={primaryRed}
        y={-300}
        opacity={0}
      />
      
      <Txt
        ref={helmetSubtitle}
        text="I belong to Jesus!"
        fontSize={32}
        fontStyle="italic"
        fontFamily="Merriweather, Georgia, serif"
        fill={textWhite}
        y={-240}
        opacity={0}
      />

      {/* Helmet - dome */}
      <Circle
        ref={helmet}
        width={140}
        height={140}
        stroke={primaryRed}
        lineWidth={5}
        fill={`${primaryRed}40`}
        y={-100}
        startAngle={180}
        endAngle={0}
        opacity={0}
        scale={0.5}
        closed
      />

      {/* Helmet base */}
      <Rect
        ref={helmetBase}
        width={140}
        height={30}
        stroke={primaryRed}
        lineWidth={5}
        fill={`${primaryRed}40`}
        y={-30}
        opacity={0}
        scale={0.5}
      />

      <Rect
        ref={helmetBox1}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-400}
        y={50}
        opacity={0}
      />
      
      <Txt
        ref={helmetCheck1}
        text="✓ I will remember that I am saved"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-150}
        y={50}
        opacity={0}
      />

      <Rect
        ref={helmetBox2}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-400}
        y={120}
        opacity={0}
      />
      
      <Txt
        ref={helmetCheck2}
        text="✓ I will guard my thoughts and think about good things"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-5}
        y={120}
        opacity={0}
      />
    </>
  );

  yield* all(
    helmetTitle().opacity(1, 0.6),
    helmetSubtitle().opacity(1, 0.6).wait(0.2),
  );
  
  yield* all(
    helmet().opacity(1, 0.6),
    helmet().scale(1, 0.6),
    helmetBase().opacity(1, 0.6).wait(0.1),
    helmetBase().scale(1, 0.6).wait(0.1),
  );
  
  yield* all(
    helmetBox1().opacity(1, 0.4),
    helmetCheck1().opacity(1, 0.4),
  );
  
  yield* waitFor(0.3);
  
  yield* all(
    helmetBox2().opacity(1, 0.4),
    helmetCheck2().opacity(1, 0.4),
  );

  yield* waitFor(2);

  yield* all(
    helmetTitle().opacity(0, 0.5),
    helmetSubtitle().opacity(0, 0.5),
    helmet().opacity(0, 0.5),
    helmetBase().opacity(0, 0.5),
    helmetBox1().opacity(0, 0.5),
    helmetCheck1().opacity(0, 0.5),
    helmetBox2().opacity(0, 0.5),
    helmetCheck2().opacity(0, 0.5),
  );

  view.removeChildren();

  // ==================== SWORD OF THE SPIRIT ====================
  const swordTitle = createRef<Txt>();
  const swordSubtitle = createRef<Txt>();
  const swordBlade = createRef<Rect>();
  const swordHilt = createRef<Rect>();
  const swordHandle = createRef<Rect>();
  const swordCheck1 = createRef<Txt>();
  const swordBox1 = createRef<Rect>();
  const swordCheck2 = createRef<Txt>();
  const swordBox2 = createRef<Rect>();

  view.add(
    <>
      <Txt
        ref={swordTitle}
        text="SWORD OF THE SPIRIT"
        fontSize={64}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={primaryRed}
        y={-300}
        opacity={0}
      />
      
      <Txt
        ref={swordSubtitle}
        text="I speak God's Word with power!"
        fontSize={32}
        fontStyle="italic"
        fontFamily="Merriweather, Georgia, serif"
        fill={textWhite}
        y={-240}
        opacity={0}
      />

      {/* Sword */}
      <Rect
        ref={swordBlade}
        width={20}
        height={150}
        fill={textWhite}
        stroke={primaryRed}
        lineWidth={4}
        y={-130}
        opacity={0}
        rotation={0}
      />

      <Rect
        ref={swordHilt}
        width={100}
        height={20}
        fill={accentOrange}
        stroke={primaryRed}
        lineWidth={4}
        y={-45}
        opacity={0}
      />

      <Rect
        ref={swordHandle}
        width={25}
        height={40}
        fill={accentOrange}
        stroke={primaryRed}
        lineWidth={4}
        y={-10}
        opacity={0}
      />

      <Rect
        ref={swordBox1}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-400}
        y={80}
        opacity={0}
      />
      
      <Txt
        ref={swordCheck1}
        text="✓ I will read or listen to a Bible verse"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-120}
        y={80}
        opacity={0}
      />

      <Rect
        ref={swordBox2}
        width={30}
        height={30}
        stroke={accentBlue}
        lineWidth={3}
        x={-400}
        y={150}
        opacity={0}
      />
      
      <Txt
        ref={swordCheck2}
        text="✓ I will use God's Word when I feel sad, scared, or mad"
        fontSize={28}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        x={-5}
        y={150}
        opacity={0}
      />
    </>
  );

  yield* all(
    swordTitle().opacity(1, 0.6),
    swordSubtitle().opacity(1, 0.6).wait(0.2),
  );
  
  yield* all(
    swordBlade().opacity(1, 0.4),
    swordHilt().opacity(1, 0.4).wait(0.1),
    swordHandle().opacity(1, 0.4).wait(0.2),
  );

  yield* swordBlade().rotation(15, 0.3).to(-15, 0.3).to(0, 0.3);
  
  yield* all(
    swordBox1().opacity(1, 0.4),
    swordCheck1().opacity(1, 0.4),
  );
  
  yield* waitFor(0.3);
  
  yield* all(
    swordBox2().opacity(1, 0.4),
    swordCheck2().opacity(1, 0.4),
  );

  yield* waitFor(2);

  yield* all(
    swordTitle().opacity(0, 0.5),
    swordSubtitle().opacity(0, 0.5),
    swordBlade().opacity(0, 0.5),
    swordHilt().opacity(0, 0.5),
    swordHandle().opacity(0, 0.5),
    swordBox1().opacity(0, 0.5),
    swordCheck1().opacity(0, 0.5),
    swordBox2().opacity(0, 0.5),
    swordCheck2().opacity(0, 0.5),
  );

  view.removeChildren();

  // ==================== FINAL SCENE ====================
  const finalTitle = createRef<Txt>();
  const finalSubtitle = createRef<Txt>();
  const finalVerse = createRef<Txt>();

  view.add(
    <>
      <Txt
        ref={finalTitle}
        text="FINISH WITH PRAYER"
        fontSize={72}
        fontWeight={900}
        fontFamily="Montserrat, Arial, sans-serif"
        fill={primaryRed}
        y={-50}
        opacity={0}
      />
      
      <Txt
        ref={finalSubtitle}
        text="Ephesians 6:10-18"
        fontSize={42}
        fontFamily="Merriweather, Georgia, serif"
        fill={accentBlue}
        y={30}
        opacity={0}
      />

      <Txt
        ref={finalVerse}
        text="Put on the full armor of God daily"
        fontSize={32}
        fontFamily="Open Sans, Arial, sans-serif"
        fill={textWhite}
        y={100}
        opacity={0}
      />
    </>
  );

  yield* all(
    finalTitle().opacity(1, 0.8),
    finalSubtitle().opacity(1, 0.8).wait(0.3),
    finalVerse().opacity(1, 0.8).wait(0.6),
  );

  yield* waitFor(3);
});
