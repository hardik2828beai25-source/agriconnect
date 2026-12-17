import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import Home from '../pages/Home';
import PageLoader from './components/PageLoader';
import ChunkErrorBoundary from './components/ChunkErrorBoundary';
import PerfProfiler from './components/PerfProfiler';
import { loadPage } from './pageLoaders';
import '../pages/pages.css';

// Lecture 78 — React.lazy() + Suspense. The files themselves are listed in
// pageLoaders.js.
const Marketplace = lazy(() => loadPage('/marketplace'));
const Products = lazy(() => loadPage('/products'));
const TestedDashboard = lazy(() => loadPage('/tested-dashboard'));
const MarketPrices = lazy(() => loadPage('/market-prices'));
const Weather = lazy(() => loadPage('/weather'));
const CropKnowledge = lazy(() => loadPage('/crop-knowledge'));
const GovtSchemes = lazy(() => loadPage('/govt-schemes'));
const Dashboard = lazy(() => loadPage('/dashboard'));
const Login = lazy(() => loadPage('/login'));
const About = lazy(() => loadPage('/about'));
const SellCrop = lazy(() => loadPage('/sell-crop'));

function App() {
  const { pathname } = useLocation();

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        {/* One Suspense for all pages, without a key. React Router changes pages
            inside a transition, so the current page stays visible until the next
            one has arrived, instead of flashing the loader on every click. */}
        <ChunkErrorBoundary resetKey={pathname}>
          <Suspense fallback={<PageLoader />}>
            <PerfProfiler id={`page ${pathname}`}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/market-prices" element={<MarketPrices />} />
                <Route path="/weather" element={<Weather />} />
                <Route path="/crop-knowledge" element={<CropKnowledge />} />
                <Route path="/products" element={<Products />} />
                <Route path="/govt-schemes" element={<GovtSchemes />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/about" element={<About />} />
                <Route path="/sell-crop" element={<SellCrop />} />
                {/* New route — the mini project */}
                <Route path="/tested-dashboard" element={<TestedDashboard />} />
              </Routes>
            </PerfProfiler>
          </Suspense>
        </ChunkErrorBoundary>
      </main>
      <Footer />
    </>
  );
}

export default App;
