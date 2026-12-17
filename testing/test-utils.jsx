import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../src/context/ThemeContext';
import { AuthProvider } from '../src/context/AuthContext';
import { ListingsProvider } from '../src/context/ListingsContext';
import { ShopProvider } from '../src/context/ShopContext';

// The same providers as src/main.jsx. MemoryRouter replaces BrowserRouter so a
// test can start on any page.
export function AppProviders({ children, route = '/' }) {
  return (
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <AuthProvider>
          <ListingsProvider>
            <ShopProvider>{children}</ShopProvider>
          </ListingsProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

// Renders `ui` like the real app does. Returns Testing Library's result plus a
// `user` that clicks and types like a person.
export function renderWithProviders(ui, { route = '/' } = {}) {
  const user = userEvent.setup();
  const result = render(<AppProviders route={route}>{ui}</AppProviders>);
  return { user, ...result };
}

// Saves a logged-in user before rendering, for tests that are not about login.
export function seedLoggedInUser({ name = 'Ramesh Kumar', email = 'ramesh@example.com' } = {}) {
  const user = { id: 'user-1', name, email, role: 'Farmer', passwordHash: 'not-used' };
  localStorage.setItem('agri-users', JSON.stringify([user]));
  localStorage.setItem('agri-session', JSON.stringify(user.id));
  return user;
}

export function seedListing(overrides = {}) {
  const listing = {
    id: 'listing-1',
    ownerId: 'user-1',
    farmer: 'Ramesh Kumar',
    crop: 'Tomato',
    category: 'Vegetables',
    quantityKg: 1500,
    pricePerKg: 24.5,
    total: 36750,
    location: 'Jammu',
    description: 'Fresh red tomatoes, picked today.',
    status: 'Active',
    ...overrides,
  };
  const saved = JSON.parse(localStorage.getItem('agri-listings') ?? '[]');
  localStorage.setItem('agri-listings', JSON.stringify([...saved, listing]));
  return listing;
}

// Finds a whole card by the name in its heading, e.g. getCard('Wheat').
export function getCard(name) {
  return screen.getByRole('heading', { name, level: 3 }).closest('.card');
}
