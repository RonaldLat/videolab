# Motion Canvas Cheat Sheet 📝

Quick reference for common Motion Canvas operations.

## 🎬 Scene Basics

```typescript
import { makeScene2D } from '@motion-canvas/2d';
import { createRef, waitFor, all } from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  view.fill('#000000'); // Background color
  
  // Your animations here
});
```

## 🎯 Creating Elements

```typescript
// Import what you need
import { Circle, Rect, Txt, Line, Img } from '@motion-canvas/2d';

// Create with JSX
view.add(
  <>
    <Circle x={0} y={0} width={100} height={100} fill="#ff0000" />
    <Rect x={200} width={150} height={100} fill="#00ff00" />
    <Txt text="Hello" fontSize={50} fill="#ffffff" />
  </>
);
```

## 📌 References

```typescript
// Single reference
const circle = createRef<Circle>();
view.add(<Circle ref={circle} />);
yield* circle().scale(2, 1);

// Multiple refs
const circles = createRefArray<Circle>();
view.add(
  <Layout>
    {range(5).map(() => <Circle ref={circles} />)}
  </Layout>
);
```

## ⏱️ Animation Timing

```typescript
// Parallel (all at once)
yield* all(
  node1().scale(2, 1),
  node2().opacity(0, 1),
  node3().rotation(90, 1)
);

// Sequential (one after another)
yield* chain(
  node1().scale(2, 1),
  node2().opacity(0, 1),
  node3().rotation(90, 1)
);

// With delay between each
yield* chain(
  node1().scale(2, 1),
  node2().opacity(0, 1),
  0.2  // 0.2s between each
);

// Wait/pause
yield* waitFor(2);  // Wait 2 seconds
```

## 🎨 Common Animations

### Position
```typescript
// Set position
node().position([100, 200]);

// Animate position
yield* node().position([100, 200], 1);

// Animate X or Y individually
yield* node().position.x(100, 1);
yield* node().position.y(200, 1);

// Move by adding to current position
yield* node().position.add([50, 0], 1);
```

### Scale
```typescript
// Uniform scale
yield* node().scale(2, 1);

// Scale X and Y separately
yield* node().scale([2, 1], 1);

// Back to original
yield* node().scale(1, 1);
```

### Rotation
```typescript
// Rotate in degrees
yield* node().rotation(90, 1);

// Multiple rotations
yield* node().rotation(360, 1);  // One full spin
yield* node().rotation(720, 2);  // Two full spins
```

### Opacity
```typescript
// Fade in
yield* node().opacity(1, 1);

// Fade out
yield* node().opacity(0, 1);

// Partial transparency
yield* node().opacity(0.5, 1);
```

### Color
```typescript
yield* node().fill('#ff0000', 1);
yield* node().fill('red', 1);
yield* node().fill('rgba(255, 0, 0, 0.5)', 1);
```

### Size
```typescript
yield* node().width(200, 1);
yield* node().height(100, 1);
yield* node().size([200, 100], 1);
```

## 🔗 Chaining

```typescript
// One after another
yield* node()
  .scale(2, 1)
  .to(1, 1)
  .to(2, 1);

// Overlap animations
yield* node()
  .scale(2, 1)
  .with(node().opacity(0.5, 1));  // Starts at same time
```

## 📐 Layout

```typescript
import { Layout } from '@motion-canvas/2d';

// Column layout (vertical)
<Layout direction="column" gap={20}>
  <Rect />
  <Rect />
  <Rect />
</Layout>

// Row layout (horizontal)
<Layout direction="row" gap={20}>
  <Rect />
  <Rect />
  <Rect />
</Layout>

// Alignment
<Layout 
  direction="column"
  alignItems="center"     // horizontal alignment
  justifyContent="center" // vertical alignment
>
  <Rect />
</Layout>
```

## 🎭 Easing Functions

```typescript
import {
  linear,
  easeInCubic,
  easeOutCubic,
  easeInOutCubic,
  easeInElastic,
  easeOutElastic,
  easeInOutElastic,
  easeInBack,
  easeOutBack,
  easeInOutBack,
} from '@motion-canvas/core';

// Use as third parameter
yield* node().scale(2, 1, easeOutCubic);
yield* node().position([100, 0], 1, easeInOutElastic);
```

## 🎨 Signals (Reactive Properties)

```typescript
// In a custom component
import { initial, signal } from '@motion-canvas/2d';
import { SimpleSignal, SignalValue } from '@motion-canvas/core';

@initial('Hello')
@signal()
public declare readonly text: SimpleSignal<string, this>;

// Get value
const value = this.text();

// Set value instantly
this.text('New value');

// Animate value
yield* this.text('New value', 1);
```

## 📝 Text

```typescript
import { Txt } from '@motion-canvas/2d';

<Txt
  text="Hello World"
  fontSize={50}
  fontFamily="Arial"
  fontWeight={700}
  fill="#ffffff"
  textAlign="center"
/>

// Animate text
yield* textNode().text('New text', 1);
yield* textNode().fontSize(100, 1);
```

## 🖼️ Images

```typescript
import { Img } from '@motion-canvas/2d';
import myImage from '../images/photo.png';

<Img src={myImage} width={300} height={200} />

// Animate
yield* imgNode().scale(1.5, 1);
yield* imgNode().opacity(0, 1);
```

## 🎬 Video

```typescript
import { Video } from '@motion-canvas/2d';
import myVideo from '../videos/clip.mp4';

const videoRef = createRef<Video>();

view.add(<Video ref={videoRef} src={myVideo} />);

// Play
videoRef().play();

// Pause
videoRef().pause();

// Seek
videoRef().seek(5);  // 5 seconds
```

## 🔊 Audio (in project.ts)

```typescript
import audio from '../audio/voiceover.mp3';

export default makeProject({
  scenes: [example],
  audio: audio,
});
```

## 🎯 Positioning

```typescript
// Absolute positioning
<Rect x={100} y={-50} />

// Anchor points (shortcuts)
<Rect top={-300} />          // Top edge at -300
<Rect bottom={300} />        // Bottom edge at 300
<Rect left={-400} />         // Left edge at -400
<Rect right={400} />         // Right edge at 400
<Rect topLeft={[-400, -300]} />

// Center of screen is (0, 0)
// Top-left is (-960, -540) for 1920x1080
// Bottom-right is (960, 540) for 1920x1080
```

## 🎨 Shapes

```typescript
// Circle
<Circle width={100} height={100} fill="#ff0000" />

// Rectangle
<Rect width={200} height={100} fill="#00ff00" radius={10} />

// Line
<Line
  points={[[0, 0], [100, 100], [200, 0]]}
  stroke="#ffffff"
  lineWidth={5}
/>

// Polygon
<Polygon
  sides={6}
  size={100}
  fill="#0000ff"
/>
```

## 🔄 Loops

```typescript
import { range } from '@motion-canvas/core';

// Create multiple elements
view.add(
  <Layout>
    {range(10).map(i => (
      <Circle x={i * 50} width={30} height={30} />
    ))}
  </Layout>
);

// Animate in sequence
for (let i = 0; i < circles.length; i++) {
  yield* circles[i]().scale(1.5, 0.3);
  yield* waitFor(0.1);
}

// Animate with stagger
yield* chain(
  ...circles.map(c => c().opacity(1, 0.3)),
  0.1  // stagger delay
);
```

## 🎯 Common Patterns

### Fade in from nothing
```typescript
<Node opacity={0} scale={0} />
yield* all(
  node().opacity(1, 0.5),
  node().scale(1, 0.5)
);
```

### Pulse effect
```typescript
yield* node().scale(1.2, 0.3).to(1, 0.3);
```

### Slide in from left
```typescript
<Node x={-1000} opacity={0} />
yield* all(
  node().x(0, 0.8),
  node().opacity(1, 0.8)
);
```

### Bounce
```typescript
import { easeOutBounce } from '@motion-canvas/core';
yield* node().position.y(100, 1, easeOutBounce);
```

### Typing effect
```typescript
const fullText = "Hello World";
for (let i = 0; i <= fullText.length; i++) {
  textNode().text(fullText.substring(0, i));
  yield* waitFor(0.05);
}
```

## 🐛 Debugging

```typescript
// Log to console
console.log('Value:', node().position());

// Wait and inspect
yield* waitFor(0);
console.log('At this frame');

// Slow down
yield* node().scale(2, 10);  // Very slow
```

## 📦 Imports Reference

```typescript
// Core
import { makeScene2D } from '@motion-canvas/2d';
import {
  all,
  chain,
  createRef,
  createRefArray,
  waitFor,
  range,
  easeOutCubic,
  easeInOutCubic,
  easeOutElastic,
} from '@motion-canvas/core';

// Components
import {
  Circle,
  Rect,
  Txt,
  Line,
  Img,
  Video,
  Layout,
  Node,
} from '@motion-canvas/2d';

// Signals
import {
  initial,
  signal,
  SimpleSignal,
  SignalValue,
} from '@motion-canvas/2d';
```

## 🎓 Tips

1. **yield\*** plays an animation and waits for it
2. **all()** runs animations in parallel
3. **chain()** runs animations sequentially
4. **waitFor()** pauses execution
5. **Easing functions** go as the 3rd parameter
6. **Center is (0, 0)** in the coordinate system
7. **Generator functions** use function\* syntax
8. **Refs** give you handles to animate elements
9. **Signals** are reactive, animatable properties
10. **Save often** - use Ctrl+S frequently!

---

Keep this handy while coding! 🚀
