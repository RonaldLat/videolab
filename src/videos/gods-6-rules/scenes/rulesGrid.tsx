// src/videos/gods-6-rules/scenes/rulesGrid.tsx
// LEARNING: Grid layouts, data-driven animations, complex timing
import {makeScene2D, Txt, Rect, Node, Circle} from '@motion-canvas/2d';
import {all, createRef, waitFor, sequence} from '@motion-canvas/core';
import {easeOutBack} from '@motion-canvas/core/lib/tweening';
import {Gradient} from '@motion-canvas/2d/lib/partials';

export default makeScene2D(function* (view) {
  // ==========================================
  // TECHNIQUE 10: Data-Driven Animation
  // ==========================================
 
  const rulesData = [
    {
      number: 2,
      icon: '🌱',
      title: 'Invest in What God Gave You',
      rule: 'Focus on gifts, skills, and callings He placed in you.',
      bullets: [
        'You are your greatest asset.',
        'Work in your purpose, results follow.',
        'Purpose creates profit that lasts.',
      ],
      duration: 22,
      color: '#10b981', // Green
    },
    {
      number: 3,
      icon: '♾️',
      title: 'The Power of Faithful Habits',
      rule: 'Let daily discipline turn prayers into prosperity.',
      bullets: [
        'Small acts of faith build great results.',
        'Consistency compounds like interest.',
        'God blesses what you steward.',
      ],
      duration: 23,
      color: '#f59e0b', // Gold
    },
    {
      number: 4,
      icon: '🙏',
      title: 'Be Faithful When Others Fear',
      rule: 'Stay grounded in faith when everyone panics.',
      bullets: [
        'Fear makes people sell. Faith makes people sow.',
        'Storms reveal who\'s truly rooted.',
        'Blessings flow when trust replaces anxiety.',
      ],
      duration: 22,
      color: '#8b5cf6', // Purple
    },
    {
      number: 5,
      icon: '💰',
      title: 'Earn While You Serve',
      rule: 'Build income that helps others—not just yourself.',
      bullets: [
        'God blesses hands that bless others.',
        'True wealth creates freedom and impact.',
        'Money should move through you, not rule you.',
      ],
      duration: 23,
      color: '#3b82f6', // Blue
    },
    {
      number: 6,
      icon: '📖',
      title: 'Learn God\'s Wisdom Daily',
      rule: 'Invest in Scripture—best financial education.',
      bullets: [
        'God\'s Word compounds like interest.',
        'Revelation leads to right decisions.',
        'No one can steal divine wisdom.',
      ],
      duration: 25,
      color: '#ef4444', // Red
    },
  ];
 
  // ==========================================
  // TECHNIQUE 11: Reusable Component Function (Fixed)
  // ==========================================
 
  function createRuleCard(
    ruleData: typeof rulesData[0],
    container: Node
  ) {
    const cardRef = createRef<Rect>();
    const numberBadge = createRef<Circle>();
    const iconRef = createRef<Txt>();
    const titleRef = createRef<Txt>();
    const ruleRef = createRef<Txt>();
    const bullets: ReturnType<typeof createRef<Txt>>[] = [];
 
    // Add the main card first
    container.add(
      <Rect
        ref={cardRef}
        width={550}
        height={680}
        fill={'#1e293b'}
        radius={20}
        stroke={ruleData.color}
        lineWidth={4}
        opacity={0}
        scale={0.8}
      >
        {/* Number badge */}
        <Circle
          ref={numberBadge}
          x={-220}
          y={-300}
          size={60}
          fill={ruleData.color}
        >
          <Txt
            fill={'#ffffff'}
            fontSize={32}
            fontWeight={900}
            text={ruleData.number.toString()}
          />
        </Circle>
 
        {/* Icon */}
        <Txt
          ref={iconRef}
          y={-220}
          fontSize={80}
          text={ruleData.icon}
        />
 
        {/* Title */}
        <Txt
          ref={titleRef}
          y={-120}
          width={500}
          fill={'#ffffff'}
          fontSize={28}
          fontWeight={700}
          text={ruleData.title}
          textAlign={'center'}
          textWrap={true}
        />
 
        {/* Rule text */}
        <Txt
          ref={ruleRef}
          y={-20}
          width={480}
          fill={ruleData.color}
          fontSize={20}
          fontWeight={600}
          text={ruleData.rule}
          textAlign={'center'}
          textWrap={true}
        />
      </Rect>
    );
 
    // NOW it's safe to add bullets (cardRef() is valid)
    ruleData.bullets.forEach((bulletText: string, index: number) => {
      const bulletRef = createRef<Txt>();
 
      cardRef().add(
        <Txt
          ref={bulletRef}
          y={80 + index * 70}
          width={460}
          fill={'#cbd5e1'}
          fontSize={18}
          text={`• ${bulletText}`}
          textAlign={'left'}
          x={-210}
          textWrap={true}
          opacity={0}
        />
      );
 
      bullets.push(bulletRef);
    });
 
    return {
      card: cardRef(),
      elements: { numberBadge, iconRef, titleRef, ruleRef, bullets },
    };
  }
 
  // ==========================================
  // BACKGROUND
  // ==========================================
 
  const bgGradient = new Gradient({
    type: 'linear',
    angle: 135,
    stops: [
      { offset: 0, color: '#0f172a' },
      { offset: 1, color: '#1e3a8a' },
    ],
  });
 
  view.add(
    <Rect
      width={1920}
      height={1080}
      fill={bgGradient}
    />
  );
 
  // Container for the current rule card
  const ruleContainer = createRef<Node>();
  view.add(<Node ref={ruleContainer} />);
 
  // ==========================================
  // ANIMATION: Loop through each rule
  // ==========================================
 
  for (const ruleData of rulesData) {
    // Clear previous rule
    ruleContainer().removeChildren();
 
    // Create this rule's card
    const { card, elements } = createRuleCard(ruleData, ruleContainer());
 
    // CARD ENTRANCE (2 seconds)
    yield* all(
      card.opacity(1, 0.8),
      card.scale(1, 0.8, easeOutBack)
    );
 
    yield* waitFor(0.5);
 
    // BULLETS APPEAR WITH STAGGER
    yield* sequence(
      0.6,
      ...elements.bullets.map((bullet) =>
        all(
          bullet().opacity(1, 0.5),
          bullet().position.x(-210, 0.5, easeOutBack)
        )
      )
    );
 
    // HOLD for remaining audio time
    const animationTime = 2 + 0.5 + (elements.bullets.length * 0.6) + 0.5;
    const holdTime = ruleData.duration - animationTime - 1; // reserve 1s for exit
    yield* waitFor(Math.max(holdTime, 2));
 
    // EMPHASIS PULSE
    yield* all(
      card.scale(1.05, 0.3).to(1, 0.3),
      elements.iconRef().scale(1.2, 0.3).to(1, 0.3)
    );
 
    // CARD EXIT
    yield* all(
      card.opacity(0, 0.6),
      card.scale(0.9, 0.6)
    );
 
    yield* waitFor(0.2);
  }
 
  yield* waitFor(0.5);
});
// ==========================================
// WHAT YOU LEARNED:
// ==========================================
/*
1. DATA-DRIVEN PATTERNS
   - Define all content in an array of objects
   - Loop through data to create elements
   - Change data, animation updates automatically
   - HUGE time saver for similar elements
2. REUSABLE COMPONENT FUNCTIONS
   - createRuleCard() builds a complete card
   - Pass data in, get refs out
   - Use same function 5 times with different data
   - This is how professionals work!
3. DYNAMIC TIMING
   - Calculate animation time: entrance + bullets + hold
   - Adjust holdTime based on audio duration
   - Ensures perfect sync even if content changes
4. SEQUENTIAL DISPLAY
   - Show one rule at a time (not all at once)
   - Clear previous content with removeChildren()
   - Keeps viewer focused
5. GRID ALTERNATIVE (not used here, but useful)
   - To show all 6 rules at once:
   - Calculate positions: x = col * 600, y = row * 400
   - Create 2x3 or 3x2 grid layout
6. PRODUCTION TIP
   - For your video: Use this sequential approach
   - Easier to sync with audio
   - One rule = one voiceover section
   - Viewer can focus on one message at a time
ADVANCED CHALLENGE:
Try modifying this to show 2 rules side-by-side instead!
Hint: Change x positions to -300 and 300,
show 3 pairs instead of 5 singles.
*/
