import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ListingsProvider } from './context/ListingsContext.jsx'
import { ShopProvider } from './context/ShopContext.jsx'

// Provider order (outermost -> innermost):
//   BrowserRouter  - routing, needed by Link/NavLink everywhere
//   ThemeProvider  - global light/dark theme (depends on nothing else)
//   AuthProvider   - shared farmer profile
//   ShopProvider   - cart + wishlist (already existed)
// Every component inside <App /> can now call useTheme(), useAuth()
// and useShop() directly.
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
)
