// Vite only exposes variables that start with VITE_ to browser code, and their
// values are always strings. Anything here is public — never put secrets in it.
export const PERF_LOG = import.meta.env.VITE_PERF_LOG === 'true';
