import OriginalApp from '../../src/App';
import OptimizedApp from '../../src/optimized/App';

// Every integration test runs twice: on your original app and on the optimized
// one. If an optimization changed any behaviour, one of the two would fail.
export const apps = [
  ['original app', OriginalApp],
  ['optimized app', OptimizedApp],
];
