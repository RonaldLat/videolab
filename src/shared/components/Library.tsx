// src/shared/components/library.tsx
// REUSABLE COMPONENTS - Use these in every video!

import {Txt, Rect, Circle, Node, Line, Gradient} from '@motion-canvas/2d';
import {all, createRef, sequence, waitFor, createSignal} from '@motion-canvas/core';
import {easeOutBack, easeInOutCubic} from '@motion-canvas/core/lib/tweening';
import {PossibleVector2, Vector2} from '@motion-canvas/core';

// =====================================================
// 1. GRADIENT BACKGROUND (Modern Syntax)
// =====================================================

export function createGradientBackground(
  container: Node,
  topColor: string = '#1e3a8a',
  bottomColor: string = '#0f172a'
) {
  const bgRef = createRef<Rect>();
  
  container.add(
    <Rect
      ref={bgRef}
      width={1920}
      height={1080}
    >
      {/* Modern Motion Canvas gradient syntax */}
      <Gradient
        type={'linear'}
        from={[0, -540]}  // Top of screen
        to={[0, 540]}     // Bottom of screen
        stops={[
          { offset: 0, color: topColor },
          { offset: 1, color: bottomColor },
        ]}
      />
    </Rect>
  );
  
  return bgRef();
}

// =====================================================
// 2. ANIMATED TITLE CARD
// =====================================================

export interface TitleCardData {
  mainText: string;
  subText?: string;
  accentColor?: string;
}

export function* createTitleCard(
  container: Node,
  data: TitleCardData
) {
  const mainRef = createRef<Txt>();
  const subRef = createRef<Txt>();
  
  container.add(
    <>
      <Txt
        ref={mainRef}
        y={-50}
        fill={data.accentColor || '#fbbf24'}
        fontSize={90}
        fontWeight={900}
        text={data.mainText}
        opacity={0}
      />
      {data.subText && (
        <Txt
          ref={subRef}
          y={80}
          fill={'#cbd5e1'}
          fontSize={42}
          text={data.subText}
          opacity={0}
        />
      )}
    </>
  );
  
  // Animate in
  yield* mainRef().opacity(1, 0.8);
  yield* mainRef().scale(0.9, 0).to(1, 0.8, easeOutBack);
  
  if (data.subText) {
    yield* subRef().opacity(1, 0.8);
  }
  
  return { main: mainRef(), sub: subRef() };
}

// =====================================================
// 3. RULE CARD WITH ICON
// =====================================================

export interface RuleCardData {
  number: number;
  icon: string;
  title: string;
  description: string;
  bullets: string[];
  color: string;
}

export function createRuleCard(
  container: Node,
  data: RuleCardData,
  position: PossibleVector2<number> = [0, 0]
) {
  const cardRef = createRef<Rect>();
  const iconCircle = createRef<Circle>();
  const numberBadge = createRef<Circle>();
  const titleRef = createRef<Txt>();
  const descRef = createRef<Txt>();
  const bulletRefs: any[] = [];
  
  const cardNode = (
    <Rect
      ref={cardRef}
      position={position}
      width={700}
      height={800}
      radius={20}
      lineWidth={5}
      stroke={data.color}
      opacity={0}
      scale={0.8}
    >
      {/* Card background gradient */}
      <Gradient
        type={'linear'}
        from={[0, -400]}
        to={[0, 400]}
        stops={[
          { offset: 0, color: '#1e293b' },
          { offset: 1, color: '#0f172a' },
        ]}
      />
      
      {/* Number badge */}
      <Circle
        ref={numberBadge}
        position={[-280, -350]}
        size={70}
        fill={data.color}
      >
        <Txt
          fill={'#ffffff'}
          fontSize={36}
          fontWeight={900}
          text={data.number.toString()}
        />
      </Circle>
      
      {/* Icon circle background */}
      <Circle
        ref={iconCircle}
        y={-230}
        size={150}
        lineWidth={4}
        stroke={data.color}
        fill={'rgba(0,0,0,0.3)'}
      >
        <Txt
          fontSize={70}
          text={data.icon}
        />
      </Circle>
      
      {/* Title */}
      <Txt
        ref={titleRef}
        y={-100}
        width={650}
        fill={'#ffffff'}
        fontSize={36}
        fontWeight={800}
        text={data.title}
        textAlign={'center'}
        textWrap
      />
      
      {/* Description */}
      <Rect
        y={10}
        width={630}
        height={100}
        radius={12}
        fill={'rgba(255,255,255,0.05)'}
      >
        <Txt
          ref={descRef}
          width={600}
          fill={data.color}
          fontSize={22}
          fontWeight={600}
          text={data.description}
          textAlign={'center'}
          textWrap
        />
      </Rect>
      
      {/* Bullets */}
      <Node y={150}>
        {data.bullets.map((bullet, i) => {
          const bulletRef = createRef<Node>();
          bulletRefs.push(bulletRef);
          
          return (
            <Node
              key={i}
              ref={bulletRef}
              y={i * 85}
              opacity={0}
            >
              <Circle
                x={-290}
                size={20}
                fill={data.color}
              />
              <Txt
                x={-260}
                width={540}
                fill={'#cbd5e1'}
                fontSize={20}
                text={bullet}
                textAlign={'left'}
                textWrap
              />
            </Node>
          );
        })}
      </Node>
    </Rect>
  );
  
  container.add(cardNode);
  
  return {
    card: cardRef(),
    icon: iconCircle(),
    number: numberBadge(),
    title: titleRef(),
    description: descRef(),
    bullets: bulletRefs,
  };
}

// Animation for rule card
export function* animateRuleCard(refs: any) {
  // Card entrance
  yield* all(
    refs.card.opacity(1, 0.8),
    refs.card.scale(1, 0.8, easeOutBack)
  );
  
  yield* waitFor(0.3);
  
  // Icon pulse
  yield* refs.icon.scale(1.1, 0.4).to(1, 0.4);
  
  yield* waitFor(0.3);
  
  // Bullets appear with stagger
  yield* sequence(
    0.2,
    ...refs.bullets.map((b: any) =>
      all(
        b().opacity(1, 0.5),
        b().position.x(0, 0.5, easeOutBack)
      )
    )
  );
  
  yield* waitFor(2);
}

// =====================================================
// 4. COMPARISON LAYOUT (Good vs Bad)
// =====================================================

export interface ComparisonData {
  bad: {
    title: string;
    icon: string;
    points: string[];
  };
  good: {
    title: string;
    icon: string;
    points: string[];
  };
}

export function createComparisonLayout(
  container: Node,
  data: ComparisonData
) {
  const leftPanel = createRef<Node>();
  const rightPanel = createRef<Node>();
  const divider = createRef<Line>();
  
  // Left side (Bad - Red)
  const leftCard = (
    <Node ref={leftPanel} x={-480} opacity={0}>
      <Rect
        width={800}
        height={900}
        radius={20}
        lineWidth={5}
        stroke={'#ef4444'}
        fill={'#7f1d1d'}
        opacity={0.3}
      />
      
      <Txt y={-380} fontSize={70} text={data.bad.icon} />
      <Txt y={-280} fontSize={40} fontWeight={700} fill={'#fca5a5'} text={data.bad.title} />
      
      <Node y={-50}>
        {data.bad.points.map((point, i) => (
          <Txt
            key={i}
            y={i * 80}
            width={700}
            fill={'#fecaca'}
            fontSize={24}
            text={`• ${point}`}
            textAlign={'left'}
            textWrap
          />
        ))}
      </Node>
    </Node>
  );
  
  // Right side (Good - Green)
  const rightCard = (
    <Node ref={rightPanel} x={480} opacity={0}>
      <Rect
        width={800}
        height={900}
        radius={20}
        lineWidth={5}
        stroke={'#10b981'}
        fill={'#064e3b'}
        opacity={0.3}
      />
      
      <Txt y={-380} fontSize={70} text={data.good.icon} />
      <Txt y={-280} fontSize={40} fontWeight={700} fill={'#86efac'} text={data.good.title} />
      
      <Node y={-50}>
        {data.good.points.map((point, i) => (
          <Txt
            key={i}
            y={i * 80}
            width={700}
            fill={'#bbf7d0'}
            fontSize={24}
            text={`• ${point}`}
            textAlign={'left'}
            textWrap
          />
        ))}
      </Node>
    </Node>
  );
  
  // Center divider
  const dividerLine = (
    <Line
      ref={divider}
      points={[[0, -450], [0, 450]]}
      stroke={'#fbbf24'}
      lineWidth={6}
      opacity={0}
      lineDash={[20, 10]}
    />
  );
  
  container.add(
    <>
      {leftCard}
      {dividerLine}
      {rightCard}
    </>
  );
  
  return {
    left: leftPanel(),
    right: rightPanel(),
    divider: divider(),
  };
}

// =====================================================
// 5. STAT COUNTER
// =====================================================

export function* createStatCounter(
  container: Node,
  targetNumber: number,
  label: string,
  prefix: string = '$',
  duration: number = 2
) {
  const countSignal = createSignal(0);
  const numberRef = createRef<Txt>();
  const labelRef = createRef<Txt>();
  
  container.add(
    <>
      <Txt
        ref={numberRef}
        y={-50}
        fill={'#fbbf24'}
        fontSize={100}
        fontWeight={900}
        text={() => `${prefix}${Math.floor(countSignal()).toLocaleString()}`}
        opacity={0}
      />
      <Txt
        ref={labelRef}
        y={80}
        fill={'#cbd5e1'}
        fontSize={36}
        text={label}
        opacity={0}
      />
    </>
  );
  
  yield* numberRef().opacity(1, 0.5);
  yield* countSignal(targetNumber, duration, easeInOutCubic);
  yield* labelRef().opacity(1, 0.5);
  
  return { number: numberRef(), label: labelRef() };
}

// =====================================================
// 6. CTA BUTTONS (Subscribe, Like, Comment)
// =====================================================

export function createCTAButtons(container: Node) {
  const likeBtn = createRef<Rect>();
  const subBtn = createRef<Rect>();
  const commentBtn = createRef<Rect>();
  
  container.add(
    <>
      {/* Like */}
      <Rect
        ref={likeBtn}
        position={[-320, 0]}
        width={280}
        height={200}
        radius={20}
        lineWidth={5}
        stroke={'#10b981'}
        fill={'#1e293b'}
        opacity={0}
      >
        <Txt y={-50} fontSize={70} text={'👍'} />
        <Txt y={40} fontSize={36} fontWeight={900} fill={'#10b981'} text={'LIKE'} />
      </Rect>
      
      {/* Subscribe */}
      <Rect
        ref={subBtn}
        position={[0, 0]}
        width={280}
        height={200}
        radius={20}
        fill={'#ef4444'}
        opacity={0}
      >
        <Txt y={-50} fontSize={70} text={'🔔'} />
        <Txt y={40} fontSize={32} fontWeight={900} fill={'#ffffff'} text={'SUBSCRIBE'} />
      </Rect>
      
      {/* Comment */}
      <Rect
        ref={commentBtn}
        position={[320, 0]}
        width={280}
        height={200}
        radius={20}
        lineWidth={5}
        stroke={'#3b82f6'}
        fill={'#1e293b'}
        opacity={0}
      >
        <Txt y={-50} fontSize={70} text={'💬'} />
        <Txt y={40} fontSize={32} fontWeight={900} fill={'#3b82f6'} text={'COMMENT'} />
      </Rect>
    </>
  );
  
  return {
    like: likeBtn(),
    subscribe: subBtn(),
    comment: commentBtn(),
  };
}

// Animation for CTA buttons
export function* animateCTAButtons(buttons: any) {
  yield* sequence(
    0.15,
    all(
      buttons.like.opacity(1, 0.5),
      buttons.like.scale(0.8, 0).to(1, 0.5, easeOutBack)
    ),
    all(
      buttons.subscribe.opacity(1, 0.5),
      buttons.subscribe.scale(0.8, 0).to(1, 0.5, easeOutBack)
    ),
    all(
      buttons.comment.opacity(1, 0.5),
      buttons.comment.scale(0.8, 0).to(1, 0.5, easeOutBack)
    )
  );
  
  // Pulse subscribe
  yield* waitFor(0.3);
  yield* buttons.subscribe.scale(1.1, 0.3).to(1, 0.3);
}
