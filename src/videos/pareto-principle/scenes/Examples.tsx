import {makeScene2D} from '@motion-canvas/2d';
import {Txt, Layout} from '@motion-canvas/2d/lib/components';
import {createRef} from '@motion-canvas/core/lib/utils';
// 1. You must import waitFor to handle pauses in the timeline
import {waitFor} from '@motion-canvas/core/lib/flow'; 

export default makeScene2D(function* (view) {
  const textRef = createRef<Txt>();

  view.add(
    <Layout layout direction={'column'} alignItems={'center'}>
      <Txt
        ref={textRef}
        text="20% of Customers"
        fill={'#3498db'}
        fontSize={80}
        fontWeight={800}
      />
      <Txt
        text="yield 80% of Sales"
        fill={'#fff'}
        fontSize={50}
        marginTop={20}
      />
    </Layout>
  );

  // 2. Use yield* waitFor(seconds) instead of Promises
  yield* waitFor(2); 
  yield* textRef().text("20% of Products", 0.5);
  
  yield* waitFor(2); 
  yield* textRef().text("20% of Clothes", 0.5);
  
  // Adding one last wait so the final text can be read before the scene ends
  yield* waitFor(2); 
});
