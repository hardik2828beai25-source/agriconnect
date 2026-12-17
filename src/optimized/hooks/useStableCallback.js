import { useCallback, useLayoutEffect, useRef } from 'react';

// Returns a function that never changes identity but always runs the latest
// version of `callback`.
//
// Why not plain useCallback? ShopContext creates new addToCart / toggleWishlist
// functions on every render, so useCallback(fn, [addToCart]) would also change
// every time and React.memo() could never skip a ProductCard. Keeping the
// latest function in a ref solves that without editing ShopContext.
//
// Only call the result from event handlers, not while rendering.
export function useStableCallback(callback) {
  const latest = useRef(callback);

  useLayoutEffect(() => {
    latest.current = callback;
  });

  return useCallback((...args) => latest.current(...args), []);
}
