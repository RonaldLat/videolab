import {makeScene2D} from '@motion-canvas/2d';
import {Txt, Layout, Rect} from '@motion-canvas/2d/lib/components';
import {createRef} from '@motion-canvas/core/lib/utils';
// 1. ADD 'waitFor' TO THIS IMPORT
import {all, waitFor} from '@motion-canvas/core/lib/flow'; 

export default makeScene2D(function* (view) {
  const text = createRef<Txt>();
  const line = createRef<Rect>();

  view.add(
    <Layout layout direction={'column'} alignItems={'center'} gap={40}>
      <Txt
        ref={text}
        text="THE PARETO PRINCIPLE:"
        fill={'#3498db'}
        fontSize={60}
        fontWeight={900}
      />
      <Rect ref={line} width={0} height={8} fill={'#3498db'} radius={4} />
      <Txt
        text="A small number of causes create most of the results."
        fill={'#fff'}
        fontSize={50}
        width={800}
        textWrap={true}
        textAlign={'center'}
      />
    </Layout>
  );

  yield* line().width(600, 1);
  
  // 2. REPLACE THE PROMISE WITH THIS:
  yield* waitFor(5); 
});
