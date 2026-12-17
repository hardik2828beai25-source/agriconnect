// Lecture 74 — a button that changes shared state (ThemeContext).
import { screen } from '@testing-library/react';
import ThemeToggle from '../../src/components/ThemeToggle';
import { renderWithProviders } from '../../testing/test-utils';

const pageTheme = () => document.documentElement.getAttribute('data-theme');

test('switches the page between light and dark', async () => {
  const { user } = renderWithProviders(<ThemeToggle />);
  expect(pageTheme()).toBe('light');

  await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(pageTheme()).toBe('dark');

  await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));
  expect(pageTheme()).toBe('light');
});

test('remembers the choice after a refresh', async () => {
  const { user, unmount } = renderWithProviders(<ThemeToggle />);
  await user.click(screen.getByRole('button'));
  unmount();

  renderWithProviders(<ThemeToggle />);
  expect(pageTheme()).toBe('dark');
});

test('ignores a saved value that is not a theme', () => {
  localStorage.setItem('agriconnect-theme', 'purple');
  renderWithProviders(<ThemeToggle />);
  expect(pageTheme()).toBe('light');
});
