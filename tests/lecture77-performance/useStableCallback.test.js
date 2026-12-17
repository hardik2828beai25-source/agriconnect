// Lecture 77 — the useCallback() helper used by ProductGrid.
import { renderHook } from '@testing-library/react';
import { useStableCallback } from '../../src/optimized/hooks/useStableCallback';

test('keeps one identity but always calls the newest function', () => {
  const first = jest.fn();
  const second = jest.fn(() => 'result');
  const { result, rerender } = renderHook(({ fn }) => useStableCallback(fn), { initialProps: { fn: first } });
  const initial = result.current;

  rerender({ fn: second });

  expect(result.current).toBe(initial);
  expect(result.current(7, 'x')).toBe('result');
  expect(second).toHaveBeenCalledWith(7, 'x');
  expect(first).not.toHaveBeenCalled();
});
