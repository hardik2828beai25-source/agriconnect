import { memo } from 'react';

const counts = {};

// Wraps a component so every real run of its function is counted under `name`.
// The wrapper calls the component inside itself, so re-renders caused by a
// context are counted too. A memo() component is unwrapped, counted, and
// wrapped in memo() again.
//
//   jest.mock('../../src/components/CropCard', () =>
//     require('../../testing/render-counter').countedModule(
//       'CropCard', jest.requireActual('../../src/components/CropCard')));
export function countedModule(name, actualModule) {
  const Component = actualModule.default;
  const isMemo = typeof Component === 'object';
  const inner = isMemo ? Component.type : Component;

  const Counted = (props) => {
    counts[name] = (counts[name] ?? 0) + 1;
    return inner(props);
  };
  return { __esModule: true, ...actualModule, default: isMemo ? memo(Counted) : Counted };
}

// Runs `action` and returns how many times each named component rendered in it.
export async function countRenders(action) {
  Object.keys(counts).forEach((name) => delete counts[name]);
  await action();
  return { ...counts };
}
