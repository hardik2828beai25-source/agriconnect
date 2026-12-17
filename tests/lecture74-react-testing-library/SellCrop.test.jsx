// Lecture 74 — a longer form: live total, validation and a confirm popup.
import { screen, within } from '@testing-library/react';
import SellCrop from '../../src/pages/SellCrop';
import { renderWithProviders, seedLoggedInUser } from '../../testing/test-utils';

const submit = (user) => user.click(screen.getByRole('button', { name: /List Your Crop/ }));

async function fillForm(user) {
  await user.type(screen.getByLabelText('Crop Name'), 'Tomato');
  await user.selectOptions(screen.getByLabelText('Crop Category'), 'Vegetables');
  await user.type(screen.getByLabelText('Quantity (kg)'), '1500');
  await user.type(screen.getByLabelText('Price per kg (₹)'), '24.5');
  await user.type(screen.getByLabelText('Location'), 'Jammu');
  await user.type(screen.getByLabelText('Description'), 'Fresh red tomatoes');
}

test('logged-out visitors are asked to login', () => {
  renderWithProviders(<SellCrop />);

  expect(screen.getByRole('heading', { name: 'Please login to sell your crop' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Login / Register' })).toHaveAttribute('href', '/login');
  expect(screen.queryByRole('form')).not.toBeInTheDocument();
});

describe('when logged in', () => {
  beforeEach(() => seedLoggedInUser());

  test('calculates the total while typing', async () => {
    const { user } = renderWithProviders(<SellCrop />);
    expect(screen.getByText('₹0')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Quantity (kg)'), '1500');
    expect(screen.getByText('₹0')).toBeInTheDocument(); // no price yet

    await user.type(screen.getByLabelText('Price per kg (₹)'), '24.5');
    expect(screen.getByText('₹36,750')).toBeInTheDocument(); // Indian number format
  });

  test('an empty form shows six errors and focuses the first field', async () => {
    const { user } = renderWithProviders(<SellCrop />);
    await submit(user);

    expect(screen.getAllByRole('alert')).toHaveLength(6);
    expect(screen.getByLabelText('Crop Name')).toHaveFocus();
  });

  test('an error disappears when its field is fixed', async () => {
    const { user } = renderWithProviders(<SellCrop />);
    await submit(user);
    await user.type(screen.getByLabelText('Crop Name'), 'Tomato');

    expect(screen.queryByText('Enter the crop name')).not.toBeInTheDocument();
    expect(screen.getAllByRole('alert')).toHaveLength(5);
  });

  test('a quantity of 0 is rejected', async () => {
    const { user } = renderWithProviders(<SellCrop />);
    await user.type(screen.getByLabelText('Quantity (kg)'), '0');
    await submit(user);
    expect(screen.getByText('Enter a quantity greater than 0')).toBeInTheDocument();
  });

  test('a valid form is listed and saved', async () => {
    const { user } = renderWithProviders(<SellCrop />);
    await fillForm(user);
    await submit(user);

    expect(screen.getByRole('heading', { name: /Your crop is listed/ })).toBeInTheDocument();
    expect(screen.getByText('Total: ₹36,750')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('agri-listings'))).toEqual([
      expect.objectContaining({ crop: 'Tomato', quantityKg: 1500, ownerId: 'user-1', status: 'Active' }),
    ]);
  });

  test('"Delete Your Crop" clears the form only after confirming', async () => {
    const { user } = renderWithProviders(<SellCrop />);
    await fillForm(user);
    const openPopup = () => user.click(screen.getByRole('button', { name: /Delete Your Crop/ }));

    await openPopup();
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'No, Keep It' }));
    expect(screen.getByLabelText('Crop Name')).toHaveValue('Tomato');

    await openPopup();
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Yes, Delete' }));
    expect(screen.getByLabelText('Crop Name')).toHaveValue('');
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });
});
