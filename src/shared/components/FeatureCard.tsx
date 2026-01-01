/**
 * FEATURE CARD COMPONENT
 * 
 * Reusable card for showcasing features, products, or information.
 * Perfect for lists, comparisons, and explanations.
 * 
 * FEATURES:
 * - Icon/emoji support
 * - Title and description
 * - Customizable colors
 * - Multiple animation styles
 */

import {
  Layout,
  LayoutProps,
  Rect,
  Circle,
  Txt,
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

export interface FeatureCardProps extends LayoutProps {
  icon?: SignalValue<string>;
  title?: SignalValue<string>;
  description?: SignalValue<string>;
  accentColor?: SignalValue<string>;
  cardWidth?: SignalValue<number>;
  cardHeight?: SignalValue<number>;
}

export class FeatureCard extends Layout {
  @initial('✨')
  @signal()
  public declare readonly icon: SimpleSignal<string, this>;

  @initial('Feature Title')
  @signal()
  public declare readonly title: SimpleSignal<string, this>;

  @initial('Feature description')
  @signal()
  public declare readonly description: SimpleSignal<string, this>;

  @initial(theme.colors.primary)
  @signal()
  public declare readonly accentColor: SimpleSignal<string, this>;

  @initial(350)
  @signal()
  public declare readonly cardWidth: SimpleSignal<number, this>;

  @initial(250)
  @signal()
  public declare readonly cardHeight: SimpleSignal<number, this>;

  private readonly cardRect = createRef<Rect>();
  private readonly iconCircle = createRef<Circle>();
  private readonly iconText = createRef<Txt>();
  private readonly titleText = createRef<Txt>();
  private readonly descText = createRef<Txt>();
  private readonly accentBar = createRef<Rect>();

  public constructor(props?: FeatureCardProps) {
    super({
      opacity: 0.01,
      scale: 0.8,
      ...props,
    });

    this.add(
      <Rect
        ref={this.cardRect}
        width={this.cardWidth}
        height={this.cardHeight}
        fill={theme.colors.surface}
        radius={theme.radius.lg}
        shadowBlur={30}
        shadowColor={theme.shadows.md}
      >
        {/* Icon circle */}
        <Circle
          ref={this.iconCircle}
          x={-100}
          y={-60}
          width={70}
          height={70}
          fill={this.accentColor}
        >
          <Txt
            ref={this.iconText}
            text={this.icon}
            fontSize={40}
          />
        </Circle>

        {/* Title */}
        <Txt
          ref={this.titleText}
          text={this.title}
          fontSize={theme.fontSizes.md}
          fontWeight={700}
          fontFamily={theme.fonts.heading}
          fill={theme.colors.text}
          y={-20}
        />

        {/* Description */}
        <Txt
          ref={this.descText}
          text={this.description}
          fontSize={theme.fontSizes.sm}
          fontFamily={theme.fonts.body}
          fill={theme.colors.textSecondary}
          y={30}
          textAlign="center"
          maxWidth={() => this.cardWidth() - 40}
        />

        {/* Accent bar */}
        <Rect
          ref={this.accentBar}
          width={100}
          height={4}
          fill={this.accentColor}
          y={-10}
          radius={2}
        />
      </Rect>
    );
  }

  /**
   * ANIMATION: Fade in with scale
   */
  public *animateIn(duration: number = theme.timing.normal): ThreadGenerator {
    yield* all(
      this.opacity(1, duration, easeOutCubic),
      this.scale(1, duration, easeOutBack),
    );
  }

  /**
   * ANIMATION: Slide in from direction
   */
  public *slideIn(
    fromX: number = -100,
    duration: number = theme.timing.normal
  ): ThreadGenerator {
    const startX = this.position.x() + fromX;
    const endX = this.position.x();
    
    this.position.x(startX);
    
    yield* all(
      this.position.x(endX, duration, easeOutCubic),
      this.opacity(1, duration, easeOutCubic),
      this.scale(1, duration, easeOutBack),
    );
  }

  /**
   * ANIMATION: Emphasize with pulse
   */
  public *emphasize(duration: number = theme.timing.fast): ThreadGenerator {
    yield* all(
      this.scale(1.05, duration, easeInOutCubic),
      this.iconCircle().scale(1.15, duration, easeOutBack),
    );
    yield* all(
      this.scale(1, duration, easeInOutCubic),
      this.iconCircle().scale(1, duration, easeInOutCubic),
    );
  }

  /**
   * ANIMATION: Fade out
   */
  public *animateOut(duration: number = theme.timing.normal): ThreadGenerator {
    yield* all(
      this.opacity(0, duration),
      this.scale(0.8, duration, easeInOutCubic),
    );
  }

  /**
   * ANIMATION: Flip icon
   */
  public *flipIcon(duration: number = theme.timing.fast): ThreadGenerator {
    yield* this.iconCircle().rotation(180, duration, easeInOutCubic);
    yield* this.iconCircle().rotation(0, duration, easeInOutCubic);
  }
}

/**
 * USAGE EXAMPLE:
 * 
 * import { FeatureCard } from '../components/FeatureCard';
 * 
 * const card = createRef<FeatureCard>();
 * 
 * view.add(
 *   <FeatureCard
 *     ref={card}
 *     icon="🚀"
 *     title="Lightning Fast"
 *     description="Optimized for speed"
 *     accentColor="#6366f1"
 *     position={[0, 0]}
 *   />
 * );
 * 
 * // Animate in
 * yield* card().animateIn();
 * 
 * // Emphasize
 * yield* card().emphasize();
 * 
 * // Slide in variant
 * yield* card().slideIn(-200);
 */
