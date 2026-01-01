/**
 * TITLE CARD COMPONENT
 * 
 * Professional animated title card for video intros.
 * Reusable across all videos!
 * 
 * FEATURES:
 * - Main title with subtitle
 * - Background decoration
 * - Multiple animation styles
 * - Fully customizable
 */

import {
  Node,
  NodeProps,
  Rect,
  Txt,
  Circle,
  initial,
  signal,
} from '@motion-canvas/2d';
import {
  SignalValue,
  SimpleSignal,
  all,
  createRef,
  easeOutCubic,
  easeOutBack,
  easeInOutCubic,
  ThreadGenerator,
} from '@motion-canvas/core';
import { theme } from '../themes/brand';

export interface TitleCardProps extends NodeProps {
  title?: SignalValue<string>;
  subtitle?: SignalValue<string>;
  titleSize?: SignalValue<number>;
  subtitleSize?: SignalValue<number>;
  accentColor?: SignalValue<string>;
}

export class TitleCard extends Node {
  @initial('Your Title')
  @signal()
  public declare readonly title: SimpleSignal<string, this>;

  @initial('Subtitle')
  @signal()
  public declare readonly subtitle: SimpleSignal<string, this>;

  @initial(theme.fontSizes.xxxl)
  @signal()
  public declare readonly titleSize: SimpleSignal<number, this>;

  @initial(theme.fontSizes.xl)
  @signal()
  public declare readonly subtitleSize: SimpleSignal<number, this>;

  @initial(theme.colors.primary)
  @signal()
  public declare readonly accentColor: SimpleSignal<string, this>;

  private readonly titleText = createRef<Txt>();
  private readonly subtitleText = createRef<Txt>();
  private readonly decorCircle1 = createRef<Circle>();
  private readonly decorCircle2 = createRef<Circle>();
  private readonly accentBar = createRef<Rect>();

  public constructor(props?: TitleCardProps) {
    super({
      ...props,
    });

    this.add(
      <>
        {/* Background decoration circles */}
        <Circle
          ref={this.decorCircle1}
          x={-600}
          y={-300}
          width={300}
          height={300}
          fill={this.accentColor}
          opacity={0.01}
        />
        <Circle
          ref={this.decorCircle2}
          x={600}
          y={300}
          width={400}
          height={400}
          fill={theme.colors.secondary}
          opacity={0.01}
        />

        {/* Accent bar on side */}
        <Rect
          ref={this.accentBar}
          x={-900}
          y={0}
          width={8}
          height={0}
          fill={this.accentColor}
          radius={4}
        />

        {/* Main title */}
        <Txt
          ref={this.titleText}
          text={this.title}
          fontSize={this.titleSize}
          fontWeight={900}
          fontFamily={theme.fonts.heading}
          fill={theme.colors.text}
          y={-80}
          opacity={0.01}
          scale={0.5}
        />

        {/* Subtitle */}
        <Txt
          ref={this.subtitleText}
          text={this.subtitle}
          fontSize={this.subtitleSize}
          fontWeight={700}
          fontFamily={theme.fonts.heading}
          fill={this.accentColor}
          y={50}
          opacity={0.01}
          scale={0.5}
        />
      </>
    );
  }

  /**
   * ANIMATION: Fade in with decorations
   */
  public *animateIn(duration: number = theme.timing.slow): ThreadGenerator {
    yield* all(
      // Background elements
      this.decorCircle1().opacity(0.15, duration, easeOutCubic),
      this.decorCircle2().opacity(0.1, duration, easeOutCubic),
      this.accentBar().height(1200, duration, easeInOutCubic),
      
      // Title
      this.titleText().opacity(1, duration * 0.8, easeOutCubic),
      this.titleText().scale(1, duration * 0.8, easeOutBack),
      
      // Subtitle slightly delayed
      this.subtitleText().opacity(1, duration * 0.8, easeOutCubic),
      this.subtitleText().scale(1, duration * 0.8, easeOutBack),
    );
  }

  /**
   * ANIMATION: Pulse for emphasis
   */
  public *pulse(duration: number = theme.timing.fast): ThreadGenerator {
    yield* this.titleText().scale(1.05, duration, easeInOutCubic);
    yield* this.titleText().scale(1, duration, easeInOutCubic);
  }

  /**
   * ANIMATION: Fade out
   */
  public *animateOut(duration: number = theme.timing.normal): ThreadGenerator {
    yield* all(
      this.titleText().opacity(0, duration),
      this.subtitleText().opacity(0, duration),
      this.decorCircle1().opacity(0, duration),
      this.decorCircle2().opacity(0, duration),
      this.accentBar().opacity(0, duration),
    );
  }

  /**
   * ANIMATION: Minimal fade (no decorations)
   */
  public *fadeIn(duration: number = theme.timing.normal): ThreadGenerator {
    yield* all(
      this.titleText().opacity(1, duration, easeOutCubic),
      this.titleText().scale(1, duration, easeOutCubic),
      this.subtitleText().opacity(1, duration, easeOutCubic),
      this.subtitleText().scale(1, duration, easeOutCubic),
    );
  }
}

/**
 * USAGE EXAMPLE:
 * 
 * import { TitleCard } from '../components/TitleCard';
 * 
 * const titleCard = createRef<TitleCard>();
 * 
 * view.add(
 *   <TitleCard
 *     ref={titleCard}
 *     title="My Video Title"
 *     subtitle="An Amazing Story"
 *     accentColor="#ff6b6b"
 *   />
 * );
 * 
 * // Animate in
 * yield* titleCard().animateIn();
 * yield* waitFor(2);
 * 
 * // Pulse
 * yield* titleCard().pulse();
 * 
 * // Animate out
 * yield* titleCard().animateOut();
 */
