// Lecture 74 — editing the profile: save, cancel and validation.
import { screen } from '@testing-library/react';
import ProfileCard from '../../src/components/ProfileCard';
import { renderWithProviders, seedLoggedInUser } from '../../testing/test-utils';

beforeEach(() => seedLoggedInUser());

async function openForm() {
  const { user } = renderWithProviders(<ProfileCard />);
  await user.click(screen.getByRole('button', { name: /Edit Profile/ }));
  return user;
}

test('opens filled in, with the cursor in the name field', async () => {
  await openForm();
  expect(screen.getByLabelText('Name')).toHaveValue('Ramesh Kumar');
  expect(screen.getByLabelText('Name')).toHaveFocus();
});

test('saves changes', async () => {
  const user = await openForm();
  await user.clear(screen.getByLabelText('Name'));
  await user.type(screen.getByLabelText('Name'), 'Suresh Patel');
  await user.selectOptions(screen.getByLabelText('Role'), 'Buyer');
  await user.click(screen.getByRole('button', { name: 'Save Changes' }));

  expect(screen.getByRole('heading', { name: 'Suresh Patel' })).toBeInTheDocument();
  expect(screen.getByText('Role: Buyer')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Profile updated');
});

test('cancel throws the changes away', async () => {
  const user = await openForm();
  await user.type(screen.getByLabelText('Name'), ' changed');
  await user.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(screen.getByRole('heading', { name: 'Ramesh Kumar' })).toBeInTheDocument();
});

test('an invalid email is marked and focused, and nothing is saved', async () => {
  const user = await openForm();
  const email = screen.getByLabelText('Email');
  await user.clear(email);
  await user.type(email, 'not-an-email');
  await user.click(screen.getByRole('button', { name: 'Save Changes' }));

  expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address');
  expect(email).toBeInvalid();
  expect(email).toHaveFocus();
  expect(JSON.parse(localStorage.getItem('agri-users'))[0].email).toBe('ramesh@example.com');
});
