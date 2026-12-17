// Lecture 73 — Vite's import.meta.env works in Jest (see
// testing/babel-plugin-vite-env.cjs).
import { render, screen } from '@testing-library/react';

const original = process.env.VITE_PERF_LOG;

afterEach(() => {
  if (original === undefined) delete process.env.VITE_PERF_LOG;
  else process.env.VITE_PERF_LOG = original;
});

function renderProfiled() {
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  // env.js reads the variable once, when it is first imported.
  jest.isolateModules(() => {
    const PerfProfiler = require('../../src/optimized/components/PerfProfiler').default;
    render(<PerfProfiler id="demo"><p>Wheat</p></PerfProfiler>);
  });
  return log;
}

test('VITE_PERF_LOG=true logs render times', () => {
  process.env.VITE_PERF_LOG = 'true';
  const log = renderProfiled();

  expect(screen.getByText('Wheat')).toBeInTheDocument();
  expect(log).toHaveBeenCalledWith(expect.stringMatching(/^\[perf\] demo · mount · [\d.]+ ms$/));
});

test.each([undefined, 'false', ''])('VITE_PERF_LOG=%s logs nothing', (value) => {
  if (value === undefined) delete process.env.VITE_PERF_LOG;
  else process.env.VITE_PERF_LOG = value;
  const log = renderProfiled();

  expect(screen.getByText('Wheat')).toBeInTheDocument();
  expect(log).not.toHaveBeenCalled();
});
