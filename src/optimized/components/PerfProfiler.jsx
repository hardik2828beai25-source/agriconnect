import { Profiler } from 'react';
import { PERF_LOG } from '../config/env';

function logRender(id, phase, actualDuration) {
  console.log(`[perf] ${id} · ${phase} · ${actualDuration.toFixed(1)} ms`);
}

// Logs how long each render took when VITE_PERF_LOG=true. Works with
// `npm run dev:optimized` only: React turns Profiler off in production builds.
function PerfProfiler({ id, children }) {
  if (!PERF_LOG) return children;
  return (
    <Profiler id={id} onRender={logRender}>
      {children}
    </Profiler>
  );
}

export default PerfProfiler;
