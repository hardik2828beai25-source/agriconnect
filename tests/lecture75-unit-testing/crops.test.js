// Lecture 75 — unit tests for the crop list helpers.
import { buildCropList, filterCrops, listingToCrop } from '../../src/optimized/utils/crops';
import { crops } from '../../src/data/mockData';

const listing = {
  id: 'a1', crop: 'Tomato', category: 'Vegetables', farmer: 'Ramesh', location: 'Jammu',
  quantityKg: 150000, pricePerKg: 24.5, description: 'Fresh', status: 'Active',
};

test('formats a saved listing for CropCard', () => {
  expect(listingToCrop(listing)).toEqual({
    id: 'listing-a1', name: 'Tomato', image: '🥕', farmer: 'Ramesh', location: 'Jammu',
    quantity: '1,50,000 kg', price: '₹24.5 / kg', category: 'Vegetables', description: 'Fresh',
  });
});

test('uses defaults for an unknown category and a missing farmer', () => {
  expect(listingToCrop({ ...listing, category: 'Flowers', farmer: undefined })).toMatchObject({
    image: '🌱', farmer: 'AgriConnect Farmer',
  });
});

test('puts new listings first and leaves out sold ones', () => {
  const list = buildCropList([listing, { ...listing, id: 'b2', status: 'Sold' }], crops);
  expect(list).toHaveLength(crops.length + 1);
  expect(list[0].id).toBe('listing-a1');
});

test('search and category work together', () => {
  const names = (options) => filterCrops(crops, options).map((crop) => crop.name);
  expect(names({})).toHaveLength(6);
  expect(names({ search: 'RI' })).toEqual(['Rice']);
  expect(names({ search: 'm' })).toEqual(['Maize', 'Mustard']);
  expect(names({ search: 'm', category: 'Grains' })).toEqual(['Maize']);
  expect(names({ search: 'xyz' })).toEqual([]);
});
