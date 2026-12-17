// Lecture 76 — UI behaviour: menus, popups, keyboard, login redirects.
import { screen } from '@testing-library/react';
import { renderWithProviders, seedLoggedInUser } from '../../testing/test-utils';
import { apps } from './apps';

describe.each(apps)('%s: UI behaviour', (_name, App) => {
  test('the mobile menu opens, and closes after choosing a page', async () => {
    const { user } = renderWithProviders(<App />);
    const toggle = screen.getByRole('button', { name: 'Toggle menu' });

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await user.click(screen.getAllByRole('link', { name: 'Weather' })[0]);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(await screen.findByText('5-Day Forecast')).toBeInTheDocument();
  });

  test('Escape closes the cart and page scrolling works again', async () => {
    const { user } = renderWithProviders(<App />);
    await user.click(screen.getByRole('button', { name: /Open cart/ }));
    expect(document.body.style.overflow).toBe('hidden');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
  });

  test('"Sell Your Crop" asks visitors to login', async () => {
    const { user } = renderWithProviders(<App />);
    await user.click(screen.getByRole('button', { name: /Sell Your Crop/ }));
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Please login to our website');

    await user.click(screen.getByRole('link', { name: 'Login / Register' }));
    expect(await screen.findByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
  });

  test('"Sell Your Crop" opens the form for logged-in users', async () => {
    seedLoggedInUser();
    const { user } = renderWithProviders(<App />);
    await user.click(screen.getByRole('button', { name: /Sell Your Crop/ }));
    expect(await screen.findByRole('form', { name: 'Sell your crop' })).toBeInTheDocument();
  });

  test('visitors opening the Dashboard are sent to Login', async () => {
    renderWithProviders(<App />, { route: '/dashboard' });
    expect(await screen.findByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
  });

  test('register from the navbar, then log out', async () => {
    const { user } = renderWithProviders(<App />);
    await user.click(screen.getByRole('button', { name: 'Login or register' }));
    await user.click(screen.getByRole('button', { name: 'Register' }));
    await user.type(screen.getByLabelText('Email'), 'sita@example.com');
    await user.type(screen.getByLabelText('Password'), 'secret123{Enter}');

    expect(await screen.findByRole('heading', { name: /Welcome, sita/ })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Profile menu for sita' }));
    await user.click(screen.getByRole('menuitem', { name: /Logout/ }));
    expect(screen.getByRole('button', { name: 'Login or register' })).toBeInTheDocument();
  });

  test('"Edit Profile" in the navbar menu opens the form on the Dashboard', async () => {
    // jsdom has no layout, so scrollIntoView does not exist there.
    Element.prototype.scrollIntoView = jest.fn();
    seedLoggedInUser();
    const { user } = renderWithProviders(<App />);

    await user.click(screen.getByRole('button', { name: /Profile menu/ }));
    await user.click(screen.getByRole('menuitem', { name: /Edit Profile/ }));
    expect(await screen.findByRole('form', { name: 'Edit profile' })).toBeInTheDocument();

    await user.clear(screen.getByLabelText('Name'));
    await user.type(screen.getByLabelText('Name'), 'Sita Devi{Enter}');
    expect(screen.getByRole('button', { name: 'Profile menu for Sita Devi' })).toBeInTheDocument();
    delete Element.prototype.scrollIntoView;
  });

  test('Dashboard tabs switch between listings and activity', async () => {
    seedLoggedInUser();
    const { user } = renderWithProviders(<App />, { route: '/dashboard' });
    expect(await screen.findByText(/You haven't listed any crops yet/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Recent Activity' }));
    expect(screen.getByText('Buyer viewed your Wheat listing')).toBeInTheDocument();
  });
});
