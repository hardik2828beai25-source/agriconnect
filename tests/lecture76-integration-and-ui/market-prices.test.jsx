// Lecture 76 — Market Prices page: route, page, data and table together.
import { screen, within } from '@testing-library/react';
import { marketPrices } from '../../src/data/mockData';
import { renderWithProviders } from '../../testing/test-utils';
import { apps } from './apps';

describe.each(apps)('%s: market prices', (_name, App) => {
  test('opens from the Home page card and shows every mandi price', async () => {
    const { user } = renderWithProviders(<App />);
    await user.click(screen.getByRole('link', { name: 'Check Prices →' }));

    expect(await screen.findByRole('heading', { name: "Today's mandi rates" })).toBeInTheDocument();
    const rows = screen.getAllByRole('row').slice(1);
    expect(rows).toHaveLength(marketPrices.length);
    marketPrices.forEach((price, i) => {
      expect(within(rows[i]).getByText(price.crop)).toBeInTheDocument();
      expect(within(rows[i]).getByText(price.price)).toBeInTheDocument();
    });
  });

  test('rising and falling prices have different badges', async () => {
    renderWithProviders(<App />, { route: '/market-prices' });
    expect(await screen.findByText('▲ +2.4%')).toHaveClass('badge-up');
    expect(screen.getByText('▼ -1.2%')).toHaveClass('badge-down');
  });

  test('the navbar marks the open page', async () => {
    renderWithProviders(<App />, { route: '/market-prices' });
    await screen.findByRole('table');
    const nav = screen.getByRole('navigation');
    expect(within(nav).getByRole('link', { name: 'Market Prices' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: 'Weather' })).not.toHaveAttribute('aria-current');
  });
});
