# Analysis of the original AgriConnect

## Architecture

A frontend-only single-page app. There is no server: data comes from `src/data/mockData.js`, and anything the user creates is saved in the browser's `localStorage`.

```
index.html            sets the saved theme before the first paint
└─ src/main.jsx       providers: Router → Theme → Auth → Listings → Shop
   └─ src/App.jsx     Navbar + CartDrawer + <Routes> + Footer
      └─ src/pages/   11 pages, each built from src/components/
```

## Technology

React 19.2, React Router 7, Vite 8, oxlint, plain CSS with variables for the light and dark themes. Before this work there were no tests and no environment variables.

## How the parts communicate

| Context | Holds | Used by | localStorage key |
|---|---|---|---|
| ThemeContext | light or dark | ThemeToggle; CSS through `data-theme` | `agriconnect-theme` |
| AuthContext | accounts, session, profile | Navbar menus, Hero, Login, Dashboard, SellCrop, ProfileCard, ListingsContext | `agri-users`, `agri-session` |
| ListingsContext | crops added by farmers | SellCrop writes; Marketplace and Dashboard read | `agri-listings` |
| ShopContext | cart, wishlist, cart open or closed | ProductCard, Navbar, CartDrawer | `agri-cart`, `agri-wishlist` |

Everything else travels through props: a page takes an array from `mockData.js` and maps it to cards.

## Components

| Component | Purpose |
|---|---|
| Navbar, AccountButton, ProfileMenu, ThemeToggle, Footer | Frame around every page |
| Hero, FeatureCard | Home page |
| CropCard | Listing, favourite, details popup, message to the farmer |
| ProductCard, CartDrawer | Shop |
| MarketPriceTable, WeatherCard, CropGuideCard, SchemeCard | Display only |
| StatCard, ListingCard, ActivityCard, ProfileCard, Avatar | Dashboard |

## Features

Register and login, edit profile, sell a crop with a live total, marketplace search and category filter, message a farmer, products with category filter, cart and wishlist, mandi prices, weather, crop guides, government schemes, light and dark theme, mobile menu.

## Where the new work fits

| Finding | Action |
|---|---|
| `App.jsx` imports all 11 pages at once | Split by route |
| Every ProductCard reads ShopContext, so one cart change renders all 14 | Read the context once in the grid, pass props to `memo()` cards |
| Marketplace rebuilds its crop objects on every key press | Keep them with `useMemo()`, wrap CropCard in `memo()` |
| Home, About, Weather and similar pages have no changing state | Left alone; `memo()` would add work for nothing |

## Issues found in the original code

None of these were changed. The first three were reproduced by running the app.

1. **Unknown addresses show an empty page.** `/abc` renders the navbar and footer with nothing between them. Add `<Route path="*" element={<NotFound />} />`.
2. **A space after the search word finds nothing.** "wheat " (phones often add the space) shows "No crops match". Use `searchTerm.trim()` in `Marketplace.jsx`.
3. **Unexpected saved data crashes the app.** If `agri-cart` holds valid JSON that is not an array, the app stops with `cart.reduce is not a function`. Check `Array.isArray()` in `loadFromStorage`.
4. **The price table has no "unchanged" state.** Any trend other than `up` is drawn as falling.
5. **Two buttons do nothing:** "Read Guide" and "Check Eligibility".
6. **The Dashboard numbers (12, 8, 24) are fixed values** from `mockData.js`, not the user's own listings.
7. **Login needs HTTPS or localhost.** It uses `crypto.subtle`, which browsers disable on plain `http://` addresses, such as opening the dev server from a phone over Wi-Fi.
8. **`npm audit` reports known issues in the installed React Router version.** Most concern server rendering, which this app does not use. `npm audit fix` updates it; run `npm test` afterwards.
