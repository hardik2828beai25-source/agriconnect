// Lecture 74 — clicking, typing and submitting, the way a buyer would.
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CropCard from '../../src/components/CropCard';
import { crops } from '../../src/data/mockData';

const wheat = crops[0];

function setup() {
  const user = userEvent.setup();
  render(<CropCard crop={wheat} />);
  return user;
}

const openDetails = (user) => user.click(screen.getByRole('button', { name: 'View Details' }));
const messageBox = () => screen.queryByLabelText('Message the farmer directly');

test('shows the listing, with the details closed', () => {
  setup();

  expect(screen.getByRole('heading', { name: 'Wheat' })).toBeInTheDocument();
  expect(screen.getByText('👤 Raj Kumar')).toBeInTheDocument();
  expect(screen.getByText('₹2,450 / quintal')).toBeInTheDocument();
  expect(messageBox()).not.toBeInTheDocument();
});

test('the heart button switches on and off', async () => {
  const user = setup();
  const heart = screen.getByRole('button', { name: 'Save to favorites' });
  expect(heart).toHaveTextContent('🤍');

  await user.click(heart);
  expect(heart).toHaveTextContent('❤️');

  await user.click(heart);
  expect(heart).toHaveTextContent('🤍');
});

test('"View Details" opens the popup and ✕ closes it', async () => {
  const user = setup();
  await openDetails(user);
  expect(screen.getByText(wheat.description)).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByText(wheat.description)).not.toBeInTheDocument();
});

test('clicking inside the popup keeps it open, clicking outside closes it', async () => {
  const user = setup();
  await openDetails(user);

  await user.click(screen.getByText(wheat.description));
  expect(screen.getByText(wheat.description)).toBeInTheDocument();

  // The dark background has no role or text, so it is found by its class.
  await user.click(document.querySelector('.modal-overlay'));
  expect(screen.queryByText(wheat.description)).not.toBeInTheDocument();
});

test('sends a message to the farmer', async () => {
  const user = setup();
  await openDetails(user);

  await user.type(messageBox(), 'I want 200 kg');
  await user.click(screen.getByRole('button', { name: 'Send Direct Request' }));

  expect(screen.getByText(/Request sent directly to Raj Kumar/)).toBeInTheDocument();
  expect(messageBox()).not.toBeInTheDocument();
});

test('does not send an empty or spaces-only message', async () => {
  const user = setup();
  await openDetails(user);

  await user.type(messageBox(), '   ');
  await user.click(screen.getByRole('button', { name: 'Send Direct Request' }));

  expect(screen.queryByText(/Request sent directly/)).not.toBeInTheDocument();
  expect(messageBox()).toBeInTheDocument();
});

test('the popup starts fresh after it is closed', async () => {
  const user = setup();
  await openDetails(user);
  await user.type(messageBox(), 'Hello');
  await user.click(screen.getByRole('button', { name: 'Send Direct Request' }));
  await user.click(screen.getByRole('button', { name: 'Close' }));

  await openDetails(user);
  expect(messageBox()).toHaveValue('');
});

test('each card keeps its own favourite state', async () => {
  const user = userEvent.setup();
  render(<>{crops.slice(0, 2).map((crop) => <div key={crop.id} data-testid={crop.name}><CropCard crop={crop} /></div>)}</>);
  const heartIn = (name) => within(screen.getByTestId(name)).getByRole('button', { name: 'Save to favorites' });

  await user.click(heartIn('Rice'));

  expect(heartIn('Rice')).toHaveTextContent('❤️');
  expect(heartIn('Wheat')).toHaveTextContent('🤍');
});
