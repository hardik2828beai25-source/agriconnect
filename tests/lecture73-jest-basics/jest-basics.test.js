// Lecture 73 — Jest without React: describe, test, expect, test.each, jest.fn.
import { parseChange, parsePrice, selectPrices, countRising } from '../../src/optimized/utils/market';
import { marketPrices } from '../../src/data/mockData';

describe('parsePrice', () => {
  test.each([
    ['₹2,450/q', 2450],
    ['₹380/q', 380],
    ['₹1,25,000', 125000],
    ['₹24.50 / kg', 24.5],
    ['Price on request', 0],
    ['', 0],
  ])('reads %s as %d', (text, expected) => {
    expect(parsePrice(text)).toBe(expected);
  });
});

describe('parseChange', () => {
  test('keeps the sign', () => {
    expect(parseChange('+2.4%')).toBeCloseTo(2.4);
    expect(parseChange('-0.7%')).toBeCloseTo(-0.7);
  });

  test('returns 0 when there is no number', () => {
    expect(parseChange('—')).toBe(0);
  });
});

describe('selectPrices', () => {
  const cropNames = (rows) => rows.map((row) => row.crop);

  test('returns every row when no option is given', () => {
    expect(selectPrices(marketPrices)).toEqual(marketPrices);
  });

  test('searches crop and market names, ignoring case and spaces', () => {
    expect(cropNames(selectPrices(marketPrices, { query: '  WHEAT ' }))).toEqual(['Wheat']);
    expect(cropNames(selectPrices(marketPrices, { query: 'punjab' }))).toEqual(['Wheat', 'Maize', 'Sugarcane']);
  });

  test('filters by trend', () => {
    expect(cropNames(selectPrices(marketPrices, { trend: 'down' }))).toEqual(['Maize', 'Sugarcane']);
  });

  test('sorts by the number in the price, not by its text', () => {
    // As text, "₹380" would come after "₹2,450".
    expect(cropNames(selectPrices(marketPrices, { sortBy: 'price-asc' }))).toEqual([
      'Sugarcane', 'Maize', 'Wheat', 'Rice', 'Mustard', 'Cotton',
    ]);
  });

  test('sorts by biggest rise', () => {
    expect(cropNames(selectPrices(marketPrices, { sortBy: 'change-desc' }))[0]).toBe('Cotton');
  });

  test('does not change the original array', () => {
    const before = [...marketPrices];
    selectPrices(marketPrices, { sortBy: 'price-desc' });
    expect(marketPrices).toEqual(before);
  });
});

test('countRising counts only rows with an upward trend', () => {
  expect(countRising(marketPrices)).toBe(4);
  expect(countRising([])).toBe(0);
});

test('jest.fn() records how it was called', () => {
  const onAddToCart = jest.fn();
  [3, 7].forEach((id) => onAddToCart(id));

  expect(onAddToCart).toHaveBeenCalledTimes(2);
  expect(onAddToCart).toHaveBeenLastCalledWith(7);
});
