// Adds matchers such as toBeInTheDocument(), toBeDisabled() and toHaveClass().
import '@testing-library/jest-dom';

// The app saves the cart, users and theme in localStorage. Clear it so tests
// never depend on each other. (Testing Library unmounts components by itself.)
afterEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  jest.restoreAllMocks();
});
