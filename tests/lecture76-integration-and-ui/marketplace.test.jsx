// Lecture 76 — Marketplace: page + context + cards working together.
import { screen, within } from '@testing-library/react';
import { getCard, renderWithProviders, seedListing, seedLoggedInUser } from '../../testing/test-utils';
import { apps } from './apps';

const cropNames = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);

describe.each(apps)('%s: marketplace', (_name, App) => {
  const open = async () => {
    const view = renderWithProviders(<App />, { route: '/marketplace' });
    await screen.findByRole('heading', { name: 'Fresh listings, straight from the farm' });
    return { ...view, search: screen.getByPlaceholderText(/Search crops/) };
  };

  test('shows all six sample crops', async () => {
    await open();
    expect(cropNames()).toEqual(['Wheat', 'Rice', 'Maize', 'Cotton', 'Sugarcane', 'Mustard']);
  });

  test('search and category filter combine, and reset', async () => {
    const { user, search } = await open();

    await user.type(search, 'm');
    expect(cropNames()).toEqual(['Maize', 'Mustard']);

    await user.click(screen.getByRole('button', { name: 'Grains' }));
    expect(cropNames()).toEqual(['Maize']);

    await user.clear(search);
    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(cropNames()).toHaveLength(6);
  });

  test('shows a message when nothing matches', async () => {
    const { user, search } = await open();
    await user.type(search, 'mango');
    expect(screen.getByText(/No crops match your search/)).toBeInTheDocument();
  });

  test("a farmer's own listing appears first and adds its category", async () => {
    seedListing();
    await open();

    expect(cropNames()[0]).toBe('Tomato');
    expect(within(getCard('Tomato')).getByText('⚖️ 1,500 kg')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Vegetables' })).toBeInTheDocument();
  });

  test('sold listings are hidden', async () => {
    seedListing({ status: 'Sold' });
    await open();
    expect(screen.queryByRole('heading', { name: 'Tomato' })).not.toBeInTheDocument();
  });

  test('a heart stays on while the list is being filtered', async () => {
    const { user, search } = await open();
    await user.click(within(getCard('Wheat')).getByRole('button', { name: 'Save to favorites' }));
    await user.type(search, 'wheat');
    expect(within(getCard('Wheat')).getByRole('button', { name: 'Save to favorites' })).toHaveTextContent('❤️');
  });

  test('full journey: sell a crop, then find it in Marketplace and Dashboard', async () => {
    seedLoggedInUser();
    const { user } = renderWithProviders(<App />, { route: '/sell-crop' });

    await user.type(await screen.findByLabelText('Crop Name'), 'Turmeric');
    await user.selectOptions(screen.getByLabelText('Crop Category'), 'Spices');
    await user.type(screen.getByLabelText('Quantity (kg)'), '100');
    await user.type(screen.getByLabelText('Price per kg (₹)'), '90');
    await user.type(screen.getByLabelText('Location'), 'Jammu');
    await user.type(screen.getByLabelText('Description'), 'Dried and cleaned');
    await user.click(screen.getByRole('button', { name: /List Your Crop/ }));

    await user.click(screen.getByRole('link', { name: 'View in Marketplace' }));
    await screen.findByRole('heading', { name: 'Turmeric' });
    expect(within(getCard('Turmeric')).getByText('👤 Ramesh Kumar')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Profile menu/ }));
    await user.click(screen.getByRole('menuitem', { name: /View Profile/ }));
    // Wait for the Dashboard itself: Marketplace also shows "Turmeric".
    await screen.findByRole('heading', { name: /Welcome, Ramesh/ });
    expect(screen.getByText('Turmeric')).toBeInTheDocument();
    expect(screen.getByText(/Total ₹9,000/)).toBeInTheDocument();
  });
});
