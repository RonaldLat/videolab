import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt, Layout} from '@motion-canvas/2d/lib/components';
import {createRef} from '@motion-canvas/core/lib/utils';
import {all, waitFor} from '@motion-canvas/core/lib/flow'; // Added waitFor for the pause

export default makeScene2D(function* (view) {
  const landContainer = createRef<Rect>();
  const greenBar = createRef<Rect>(); // Added a specific ref for the green bar
  const people = createRef<Txt>();

  view.add(
    <Layout layout direction={'column'} alignItems={'center'} gap={40}>
      <Txt ref={people} text="20% of People" fill={'#fff'} opacity={0} />
      
      <Rect
        ref={landContainer}
        width={800}
        height={400}
        fill={'#3d3d3d'}
        radius={20}
        clip 
      >
        {/* We attach the 'greenBar' ref directly here */}
        <Rect 
          ref={greenBar} 
          width={0} 
          height={400} 
          fill={'#2ecc71'} 
          x={-400} 
          offset={-1} 
        />
        <Txt text="80% OF LAND" fill={'#fff'} />
      </Rect>
    </Layout>
  );

  // Animation sequence
  yield* people().opacity(1, 1);
  
  // Now we animate the greenBar directly using its ref
  yield* greenBar().width(640, 1.5); // 80% of 800 is 640
  
  yield* people().text("Italy, 1800s", 1);

  // Added a wait so the viewer can see the final state
  yield* waitFor(3); 
});
