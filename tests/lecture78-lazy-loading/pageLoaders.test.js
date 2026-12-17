// Lecture 78 — preloading the page that is opened first.
jest.mock('../../src/pages/Weather', () => {
  throw new Error('Failed to fetch dynamically imported module');
});

let pageLoaders;
beforeEach(() => {
  jest.resetModules(); // forget pages loaded by the previous test
  pageLoaders = require('../../src/optimized/pageLoaders');
});

const isPromise = (value) => value instanceof Promise;

test('a page that was not preloaded is downloaded', async () => {
  const result = pageLoaders.loadPage('/about');
  expect(isPromise(result)).toBe(true);
  expect((await result).default).toEqual(expect.any(Function));
});

test.each(['/about', '/about/'])('after preloading %s the page is available immediately', async (pathname) => {
  await pageLoaders.preloadPage(pathname);

  let page;
  pageLoaders.loadPage('/about').then((module) => { page = module; });
  expect(page.default.name).toBe('About'); // no waiting in between
});

test.each(['/', '/no-such-page'])('%s has nothing to preload', async (pathname) => {
  await expect(pageLoaders.preloadPage(pathname)).resolves.toBeUndefined();
});

test('stops waiting for a slow download', async () => {
  jest.useFakeTimers();
  const done = jest.fn();
  // A page that never arrives.
  jest.spyOn(Promise.prototype, 'catch').mockReturnValueOnce(new Promise(() => {}));
  pageLoaders.preloadPage('/about', 200).then(done);

  await jest.advanceTimersByTimeAsync(199);
  expect(done).not.toHaveBeenCalled();
  await jest.advanceTimersByTimeAsync(1);
  expect(done).toHaveBeenCalled();
  jest.useRealTimers();
});

test('a failed preload does not stop the app from starting', async () => {
  await expect(pageLoaders.preloadPage('/weather')).resolves.toBeUndefined();
});
