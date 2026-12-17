import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import MarketPrices from './pages/MarketPrices';
import Weather from './pages/Weather';
import CropKnowledge from './pages/CropKnowledge';
import Products from './pages/Products';
import GovtSchemes from './pages/GovtSchemes';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import About from './pages/About';
import SellCrop from './pages/SellCrop';
import './pages/pages.css';

// App.jsx is the top-level component. It always renders the Navbar and
// Footer, and swaps out the page content in between based on the current
// URL using React Router's <Routes>.
function App() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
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
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
