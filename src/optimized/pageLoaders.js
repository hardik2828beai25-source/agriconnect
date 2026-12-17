// Lecture 78 — code splitting.
//
// Each import() becomes its own JS file in the build, downloaded only when that
// page is first opened. Home is missing on purpose: it is the first screen most
// visitors see, so it stays in the main file with Navbar and Footer.
const pageFiles = {
  '/marketplace': () => import('./pages/Marketplace'),
  '/products': () => import('./pages/Products'),
  '/tested-dashboard': () => import('./dashboard/TestedDashboard'),
  '/market-prices': () => import('../pages/MarketPrices'),
  '/weather': () => import('../pages/Weather'),
  '/crop-knowledge': () => import('../pages/CropKnowledge'),
  '/govt-schemes': () => import('../pages/GovtSchemes'),
  '/dashboard': () => import('../pages/Dashboard'),
  '/login': () => import('../pages/Login'),
  '/about': () => import('../pages/About'),
  '/sell-crop': () => import('../pages/SellCrop'),
};

const loaded = {}; // files that have already arrived

async function download(path) {
  loaded[path] = await pageFiles[path]();
  return loaded[path];
}

// For React.lazy(). It accepts a promise or any object with a then() method.
// A promise always makes React pause once, even when the file is already here,
// so for a preloaded page hand the module over immediately instead.
export function loadPage(path) {
  if (loaded[path]) return { then: (resolve) => resolve(loaded[path]) };
  return download(path);
}

// Used once, before the first render. When someone opens or refreshes a page
// other than Home, wait for its file — but only up to `maxWait` ms.
//
// Why: once React shows a <Suspense> loader it keeps it for at least 300 ms,
// even if the file arrives after 20 ms. A fast connection therefore skips the
// loader completely, and a slow one sees it after `maxWait`.
export function preloadPage(pathname, maxWait = 200) {
  const path = pathname.replace(/\/+$/, ''); // "/about/" is the same page
  if (!pageFiles[path]) return Promise.resolve();
  return Promise.race([
    download(path).catch(() => {}), // ChunkErrorBoundary shows the error later
    new Promise((resolve) => setTimeout(resolve, maxWait)),
  ]);
}
