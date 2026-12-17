# Adding this to your project, and deploying

## Add it to your own project

Nothing in your `src/` has to be edited. Commit or back up your project first.

1. Copy these into your project folder:

   ```
   jest.config.js   vite.config.optimized.js   testing/   tests/   src/optimized/
   vercel.json      netlify.toml               .env.example
   ```

2. Install the test packages:

   ```bash
   npm install -D jest@^30 jest-environment-jsdom@^30 babel-jest@^30 @babel/core@^7 @babel/preset-env@^7 @babel/preset-react@^7 @testing-library/react@^16 @testing-library/dom@^10 @testing-library/jest-dom@^6 @testing-library/user-event@^14
   ```

3. Add these lines to `"scripts"` in `package.json`:

   ```json
   "test": "jest",
   "test:watch": "jest --watch",
   "test:coverage": "jest --coverage",
   "dev:optimized": "vite --config vite.config.optimized.js",
   "build:optimized": "vite build --config vite.config.optimized.js",
   "preview:optimized": "vite preview --config vite.config.optimized.js",
   "compare:builds": "node testing/compare-builds.mjs"
   ```

4. Run `npm test` and `npm run dev:optimized`.

Your normal `npm run dev` and `npm run build` still use the original app.

## Switch to the optimized app permanently (optional)

Change one line in `index.html`:

```diff
- <script type="module" src="/src/main.jsx"></script>
+ <script type="module" src="/src/optimized/main.jsx"></script>
```

`integration/index.html` is that finished file. After this, `npm run dev` and `npm run build` use the optimized app. To go back, undo the line.

**Remember:** Marketplace, Products and ProductCard now exist twice. If you change the original, change the copy in `src/optimized/` too. The test `same-output.test.jsx` fails when their output differs.

To link the dashboard from the menu, add this to `navLinks` in `Navbar.jsx`: `{ to: '/tested-dashboard', label: 'Market Dashboard' }`.

## Environment variables

The app needs none. `VITE_PERF_LOG` is optional; copy `.env.example` to `.env.local` to use it. If you add an API later, name its address something like `VITE_API_URL` and set it in the Vercel or Netlify dashboard. Every `VITE_` value is visible to visitors, so keep secrets on a server.

## Deploy

Both config files run the tests first, so a failing test stops the deployment. They also send every address to `index.html`. Without that, refreshing `/marketplace` on a live site gives a 404.

**Vercel:** push to GitHub → vercel.com → Add New → Project → import the repository → Deploy. The settings come from `vercel.json`.

**Netlify:** push to GitHub → app.netlify.com → Add new project → Import an existing project → choose the repository → Deploy. The settings come from `netlify.toml`.

If AgriConnect is in a subfolder of the repository, set that folder as the root (Vercel) or base (Netlify) directory.

After deploying, refresh `/marketplace`, register, and open `/tested-dashboard`.

Accounts, listings and carts are stored in each visitor's browser. People using the live site do not see each other's listings until there is a backend.
