import {makeScene2D} from '@motion-canvas/2d';
import {Txt, Layout} from '@motion-canvas/2d/lib/components';
import {createRef} from '@motion-canvas/core/lib/utils';
import {waitFor} from '@motion-canvas/core/lib/flow'; // Import this!

export default makeScene2D(function* (view) {
  const text = createRef<Txt>();
  view.add(
    <Layout width={900} layout direction={'column'} alignItems={'center'}>
      <Txt
        ref={text}
        text="What if I told you 80% of your results come from just 20% of what you do?"
        fill={'#ffffff'}
        fontSize={70}
        fontWeight={800}
        textWrap={true}
        textAlign={'center'}
      />
    </Layout>
  );
  
  yield* text().scale(1.1, 1).to(1, 1);
  
  // Use this instead of Promise/setTimeout
  yield* waitFor(3); 
});
