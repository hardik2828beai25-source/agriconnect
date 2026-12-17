import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '../index.css';
import App from './App.jsx';
import { preloadPage } from './pageLoaders.js';
import { ThemeProvider } from '../context/ThemeContext.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import { ListingsProvider } from '../context/ListingsContext.jsx';
import { ShopProvider } from '../context/ShopContext.jsx';

// Entry point for the optimized build. Same providers, same order and same
// localStorage data as src/main.jsx; only <App /> is the lazy-loaded version.
preloadPage(window.location.pathname).then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <ListingsProvider>
              <ShopProvider>
                <App />
              </ShopProvider>
            </ListingsProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </StrictMode>,
  );
});
