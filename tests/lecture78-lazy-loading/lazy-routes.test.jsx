// Lecture 78 — React.lazy() routes, the Suspense loader and failed downloads.
import { screen, within } from '@testing-library/react';
import App from '../../src/optimized/App';
import { renderWithProviders, seedLoggedInUser } from '../../testing/test-utils';

// Remember when each of these two page files is first loaded.
const mockLoaded = [];
let mockWeatherFails = false;
jest.mock('../../src/pages/About', () => {
  mockLoaded.push('About');
  return jest.requireActual('../../src/pages/About');
});
jest.mock('../../src/pages/Weather', () => {
  mockLoaded.push('Weather');
  if (mockWeatherFails) throw new Error('Failed to fetch dynamically imported module');
  return jest.requireActual('../../src/pages/Weather');
});

const navLink = (name) => within(screen.getByRole('navigation')).getByRole('link', { name });

test('Home shows at once, without loading other pages', () => {
  renderWithProviders(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Connecting Farmers');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(mockLoaded).toEqual([]);
});

test('a page file is loaded on the first visit, and only that one', async () => {
  const { user } = renderWithProviders(<App />);
  expect(mockLoaded).not.toContain('About');

  await user.click(navLink('About'));
  expect(await screen.findByRole('heading', { name: 'Why we built this' })).toBeInTheDocument();
  expect(mockLoaded).toEqual(['About']);
});

test('opening a page directly shows the loader between Navbar and Footer', async () => {
  renderWithProviders(<App />, { route: '/crop-knowledge' });

  expect(screen.getByRole('status')).toHaveTextContent('Loading page...');
  expect(screen.getByRole('navigation')).toBeInTheDocument();
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();

  await screen.findByRole('heading', { name: 'Growing guides for common crops' });
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('after a click, the current page stays until the next one is ready', async () => {
  const { user } = renderWithProviders(<App />);
  const loaderSeen = jest.fn();
  const observer = new MutationObserver(() => {
    if (document.querySelector('.page-loader')) loaderSeen();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  await user.click(navLink('Govt Schemes'));
  await screen.findByRole('heading', { name: 'Connect directly with government support' });
  observer.disconnect();

  expect(loaderSeen).not.toHaveBeenCalled();
});

test.each([
  ['/marketplace', 'Fresh listings, straight from the farm'],
  ['/market-prices', "Today's mandi rates"],
  ['/crop-knowledge', 'Growing guides for common crops'],
  ['/products', 'Seeds, tools, and equipment'],
  ['/govt-schemes', 'Connect directly with government support'],
  ['/login', 'Welcome back'],
  ['/about', 'Why we built this'],
  ['/sell-crop', 'Please login to sell your crop'],
  ['/tested-dashboard', 'Market Dashboard'],
])('%s still works', async (route, heading) => {
  renderWithProviders(<App />, { route });
  expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument();
});

test('/dashboard still works when logged in', async () => {
  seedLoggedInUser();
  renderWithProviders(<App />, { route: '/dashboard' });
  expect(await screen.findByRole('heading', { name: /Welcome, Ramesh/ })).toBeInTheDocument();
});

describe('when a page file cannot be downloaded', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {}); // React also logs the error
    mockWeatherFails = true;
  });

  test('a click shows a message, and other pages keep working', async () => {
    const { user } = renderWithProviders(<App />);
    await user.click(navLink('Weather'));

    expect(await screen.findByRole('alert')).toHaveTextContent('This page could not be loaded');
    expect(screen.getByRole('button', { name: 'Reload page' })).toBeInTheDocument();

    await user.click(navLink('Products'));
    expect(await screen.findByRole('heading', { name: 'Seeds, tools, and equipment' })).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('opening it directly shows the same message', async () => {
    renderWithProviders(<App />, { route: '/weather' });
    expect(await screen.findByRole('alert')).toHaveTextContent('This page could not be loaded');
  });
});
