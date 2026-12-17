# AgriConnect: tested and optimized copy (Lectures 73–78)

This is a copy of AgriConnect with tests, performance work and lazy loading added **beside** the existing code. Every file from the original project is byte-for-byte the same, except `package.json` and `package-lock.json`, which only gained test packages and scripts.

## Run it

Needs Node 20.19+ or 22.12+ (the same as Vite 8).

```bash
npm ci
npm test                    # all 195 tests
npm run dev                 # your original app
npm run dev:optimized       # the optimized app
```

The mini project is at **/tested-dashboard** in the optimized app, for example <http://localhost:5173/tested-dashboard>. The navbar has no link to it, because the navbar was not to be changed.

## All commands

| Command | What it does |
|---|---|
| `npm test` | Run every test once |
| `npm run test:watch` | Re-run tests while you edit (needs a git repository; otherwise use `npm test -- --watchAll`) |
| `npm run test:coverage` | Also show which lines the tests reach |
| `npm test -- lecture75` | Run one lecture's tests |
| `npm run dev`, `build`, `preview`, `lint` | Unchanged, original app |
| `npm run dev:optimized` | Optimized app while developing |
| `npm run build:optimized` | Production build in `dist/optimized` |
| `npm run preview:optimized` | Open that build locally |
| `npm run compare:builds` | Table of download sizes, original against optimized |

`npm run build` empties `dist`, so run it before `build:optimized` if you want both.

## Guides

- `docs/PROJECT-ANALYSIS.md`: how the original project works, and issues found in it
- `docs/LECTURES-73-78.md`: what was done for each lecture, where it is, and how to show it
- `docs/INTEGRATION-AND-DEPLOYMENT.md`: adding this to your own project, Vercel and Netlify

## New files

```
jest.config.js                 Jest setup
vite.config.optimized.js       Vite setup for the optimized app (extends vite.config.js)
vercel.json, netlify.toml      Deployment
.env.example                   The one optional variable
integration/index.html         Ready-made version for switching permanently
testing/                       Test helpers, mocks, build comparison
tests/                         One folder per lecture, plus the mini project
src/optimized/
  main.jsx, App.jsx            Entry and lazy routes
  pageLoaders.js               The list of split pages
  components/                  memo() cards, loader, error screen
  hooks/useStableCallback.js   useCallback() helper
  pages/                       Optimized Marketplace and Products
  dashboard/                   The mini project
  utils/, config/              Small helpers
docs/, START-HERE.md           These guides
```
