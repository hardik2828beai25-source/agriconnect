# Lectures 73–78: what was done and how to show it

The integration tests run twice, once on the original app and once on the optimized one. That is how the optimized version is known to behave the same.

## Lecture 73: Testing basics with Jest

**Files:** `jest.config.js`, `testing/`, `tests/lecture73-jest-basics/`

Jest runs in Node, not through Vite, so `jest.config.js` supplies what Vite normally does:

| The app uses | Jest gets |
|---|---|
| JSX and `import` | `babel-jest` |
| A browser | `jsdom` |
| `.css` and `.png` imports | Small stand-in files |
| `import.meta.env` | A 15-line Babel plugin that reads `process.env` |
| `TextEncoder`, `crypto.subtle` | Node's own versions |

The tests cover `describe`, `test`, `expect`, `test.each`, `jest.fn`, and rendering of eight display components.

**Show it:** `npm test -- lecture73`

## Lecture 74: React Testing Library

**Files:** `tests/lecture74-react-testing-library/`

Tests find things the way a person does, by label, role and text, and use `user-event` to click and type. They cover CropCard (popup, favourite, message), Login (validation, wrong password, duplicate email), SellCrop (live total, errors, delete popup), ProfileCard and ThemeToggle.

**Show it:** `npm test -- lecture74`

## Lecture 75: Unit testing

**Files:** `tests/lecture75-unit-testing/`

| Unit | Edge cases included |
|---|---|
| FeatureCard | Special characters, missing description |
| ProductCard | Rating 0 and rounding, saved quantity, missing provider |
| MarketPriceTable | Empty list, unknown trend, new prices arriving |
| ShopContext | Removing the last item, unknown product, broken saved data |
| Crop helpers | Unknown category, missing farmer, sold listings |

**Show it:** `npm test -- lecture75`

## Lecture 76: Integration and UI testing

**Files:** `tests/lecture76-integration-and-ui/`

These render the whole app and follow a user across components. Examples: sell a crop, then find it in Marketplace and Dashboard; add products and check the navbar count, cart total and card together; open the price table from Home; mobile menu, Escape key, login redirects.

**Show it:** `npm test -- lecture76`

## Lecture 77: Performance optimization

**Files:** `src/optimized/components/`, `hooks/`, `pages/`; `tests/lecture77-performance/`

| Action | Cards rendered, original | Optimized |
|---|---|---|
| Add one product to the cart | 14 | 1 |
| Open the cart | 14 | 0 |
| Type "t" in Marketplace search | 4 | 0 |

- **`React.memo()`** skips a component when its props are the same. Wrapping the original ProductCard would not help, because it reads ShopContext and context updates ignore `memo()`. So `ProductGrid` reads the context once and passes each card plain props.
- **`useCallback()`** keeps the two handler props identical. ShopContext creates new functions on every render, so a plain `useCallback(fn, [fn])` would change too. `useStableCallback` keeps the latest function in a ref.
- **`useMemo()`** keeps the Marketplace crop objects the same while typing. Without it every card gets a "new" crop and `memo()` cannot skip anything.

**Left alone on purpose:** pages without changing state, and the filtered crop list, whose result changes on almost every render.

**Be ready to say:** with 14 small cards nobody can feel this difference. It shows the right technique, and it matters once a list has hundreds of items.

**Show it:**
1. `npm test -- lecture77` checks the numbers in the table.
2. In React DevTools, open Profiler settings and turn on "Highlight updates when components render". Press Add to Cart in `npm run dev`, then in `npm run dev:optimized`.
3. Put `VITE_PERF_LOG=true` in `.env.local` and run `npm run dev:optimized` to log render times in the console.

## Lecture 78: Lazy loading and code splitting

**Files:** `src/optimized/pageLoaders.js`, `App.jsx`, `main.jsx`, `vite.config.optimized.js`; `tests/lecture78-lazy-loading/`

- All pages except Home use `React.lazy()` and have their own file.
- `Suspense` shows "Loading page..." while a file downloads.
- If a download fails, `ChunkErrorBoundary` shows a message and a reload button instead of a blank screen.
- React and the router are in a separate `react-vendor` file that stays in the browser cache when only AgriConnect code changes.

| First visit | Original | Optimized |
|---|---|---|
| JavaScript for Home | 287.8 kB (87.4 gzip) | 263.0 kB (83.2 gzip) |
| CSS for Home | 25.8 kB | 19.1 kB |

**Be ready to say:** the saving on a first visit is small, about 5% of the gzipped JavaScript, because React and the router are most of the download and every page needs them. AgriConnect's own code for Home drops from about 60 kB to 35 kB. The saving grows as pages are added.

**A problem that was found and fixed:** once React shows a Suspense loader, it keeps it for at least 300 ms. The first version therefore opened each page in about 310 ms instead of 15 ms. Now the current page stays until the next one is ready, and a page opened directly is preloaded for up to 200 ms.

| Measured on a local server | Original | First version | Final |
|---|---|---|---|
| Click to a new page | 13–22 ms | 310–324 ms | 25–45 ms |
| Open /products directly | 49–74 ms | 371–391 ms | 74–87 ms |

**Show it:**
1. `npm run build:optimized`, then `npm run preview:optimized`.
2. Open DevTools → Network → JS. Click Marketplace: its files appear. Go away and come back: no new files.
3. To see the loader, set the network to "Slow 4G" or "3G" and refresh `/products`.
4. `npm run compare:builds` prints the size of every page.

## Mini project: tested dashboard

**Files:** `src/optimized/dashboard/`, `tests/mini-project-dashboard/`. **Address:** `/tested-dashboard`

It puts mandi prices (with search, trend filter and sort), crop listings, products and activity on one page, using the existing StatCard, MarketPriceTable, CropCard, ActivityCard, contexts and styles.

| Asked for | Where |
|---|---|
| Unit, integration and UI tests | `TestedDashboard.test.jsx`, `jest-basics.test.js`, `crops.test.js` |
| Performance | A cart change does not render the price table or the crop cards; a test checks it |
| Lazy loading and code splitting | The page is its own file, and so are the Products and Activity panels |

## What the tests do not cover

- Coverage is 96% of lines. `npm run test:coverage` lists the rest, such as a few validation messages in ProfileCard.
- `jsdom` does not draw anything, so Jest cannot see layout or colours. Those were checked once in Chromium by comparing screenshots, which is not part of `npm test`.
