// Lecture 74 — testing a form: validation, errors and successful submit.
import { screen } from '@testing-library/react';
import { Routes, Route } from 'react-router-dom';
import Login from '../../src/pages/Login';
import { useAuth } from '../../src/context/AuthContext';
import { renderWithProviders } from '../../testing/test-utils';

// Stands in for the real Dashboard, so this file tests only the form.
function FakeDashboard() {
  const { profile, logout } = useAuth();
  return (
    <>
      <p>Logged in as {profile?.email}</p>
      <button onClick={logout}>Log out</button>
    </>
  );
}

const setup = () =>
  renderWithProviders(
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<FakeDashboard />} />
    </Routes>,
    { route: '/login' }
  );

// "Login" and "Register" are both a tab and a submit button, so pick by type.
const submitButton = () => document.querySelector('button[type="submit"]');

async function fillAndSubmit(user, email, password) {
  await user.clear(screen.getByLabelText('Email'));
  await user.clear(screen.getByLabelText('Password'));
  if (email) await user.type(screen.getByLabelText('Email'), email);
  if (password) await user.type(screen.getByLabelText('Password'), password);
  await user.click(submitButton());
}

test('starts in login mode and switches to register', async () => {
  const { user } = setup();
  expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Register' }));

  expect(screen.getByRole('heading', { name: 'Create your account' })).toBeInTheDocument();
  expect(submitButton()).toHaveTextContent('Register');
});

test('shows both errors when the form is empty', async () => {
  const { user } = setup();
  await user.click(submitButton());

  expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
  expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument();
});

test.each(['ramesh', 'ramesh@', 'ramesh@farm', 'ram esh@farm.com'])('rejects the email "%s"', async (email) => {
  const { user } = setup();
  await fillAndSubmit(user, email, 'secret123');
  expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
});

test('password length: 5 is rejected, 6 is accepted', async () => {
  const { user } = setup();
  await user.click(screen.getByRole('button', { name: 'Register' }));

  await fillAndSubmit(user, 'ramesh@example.com', '12345');
  expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument();

  await fillAndSubmit(user, 'ramesh@example.com', '123456');
  expect(await screen.findByText('Logged in as ramesh@example.com')).toBeInTheDocument();
});

test('an unknown email is asked to register first', async () => {
  const { user } = setup();
  await fillAndSubmit(user, 'nobody@example.com', 'secret123');
  expect(await screen.findByRole('alert')).toHaveTextContent('No account found with this email');
});

test('register, then a wrong password fails and the right one works', async () => {
  const first = setup();
  await first.user.click(screen.getByRole('button', { name: 'Register' }));
  await fillAndSubmit(first.user, 'Ramesh@Example.com', 'secret123');
  await first.user.click(await screen.findByRole('button', { name: 'Log out' }));
  first.unmount();

  const { user } = setup();
  await fillAndSubmit(user, 'ramesh@example.com', 'wrong-password');
  expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect password.');

  await fillAndSubmit(user, 'ramesh@example.com', 'secret123');
  expect(await screen.findByText('Logged in as ramesh@example.com')).toBeInTheDocument();
});

test('the same email cannot register twice', async () => {
  const first = setup();
  await first.user.click(screen.getByRole('button', { name: 'Register' }));
  await fillAndSubmit(first.user, 'ramesh@example.com', 'secret123');
  await first.user.click(await screen.findByRole('button', { name: 'Log out' }));
  first.unmount();

  const { user } = setup();
  await user.click(screen.getByRole('button', { name: 'Register' }));
  await fillAndSubmit(user, 'RAMESH@example.com', 'another123');
  expect(await screen.findByRole('alert')).toHaveTextContent('already registered');
});

test('the password itself is never saved', async () => {
  const { user } = setup();
  await user.click(screen.getByRole('button', { name: 'Register' }));
  await fillAndSubmit(user, 'ramesh@example.com', 'secret123');
  await screen.findByText(/Logged in as/);

  expect(JSON.stringify({ ...localStorage })).not.toContain('secret123');
});
