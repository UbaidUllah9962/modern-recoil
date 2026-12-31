/**
 * Checks that the type definitions work in an app using the React 19 types.
 */
import * as React from 'react';
import {
  RecoilRoot,
  atom,
  selector,
  useRecoilBridgeAcrossReactRoots_UNSTABLE,
  useRecoilCallback,
  useRecoilState,
  useRecoilValue,
  useRecoilValueLoadable,
} from 'modern-recoil';
import {string} from 'modern-recoil-refine';
import {RecoilSync, syncEffect} from 'modern-recoil-sync';

// React.use() only exists in the React 19 types, so this fails if older types
// are resolved by mistake.
React.use;

const myAtom = atom<string>({
  key: 'atom',
  default: '',
  effects: [syncEffect({refine: string()})],
});

const mySelector = selector({
  key: 'selector',
  get: ({get}) => get(myAtom).length,
});

function Child(): React.ReactElement {
  const [value, setValue] = useRecoilState(myAtom);
  const length: number = useRecoilValue(mySelector);
  const loadable = useRecoilValueLoadable(mySelector);
  const add = useRecoilCallback(
    ({snapshot}) =>
      async (x: number) =>
        (await snapshot.getPromise(mySelector)) + x,
    [],
  );
  const RecoilBridge = useRecoilBridgeAcrossReactRoots_UNSTABLE();

  // @ts-expect-error The selector is a number
  const wrongType: string = useRecoilValue(mySelector);
  // @ts-expect-error The atom is a string
  setValue(123);

  return (
    <RecoilBridge>
      <button
        onClick={() => {
          setValue(value + '1');
          add(1).then(x => x.toFixed());
        }}>
        {length}
        {loadable.state}
        {wrongType}
      </button>
    </RecoilBridge>
  );
}

export const App = () => (
  <RecoilRoot initializeState={({set}) => set(myAtom, 'value')}>
    <RecoilSync storeKey="store" read={() => 'value'}>
      <Child />
      <Child />
    </RecoilSync>
  </RecoilRoot>
);

// @ts-expect-error children are required
export const MissingChildren = () => <RecoilRoot />;
