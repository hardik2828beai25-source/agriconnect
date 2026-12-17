// Lecture 73 — do the existing display components render the data they get?
import { render, screen } from '@testing-library/react';
import ActivityCard from '../../src/components/ActivityCard';
import Avatar from '../../src/components/Avatar';
import CropGuideCard from '../../src/components/CropGuideCard';
import ListingCard from '../../src/components/ListingCard';
import SchemeCard from '../../src/components/SchemeCard';
import StatCard from '../../src/components/StatCard';
import WeatherCard, { ForecastCard } from '../../src/components/WeatherCard';

test('StatCard shows the icon, value and label', () => {
  render(<StatCard icon="📋" label="Total Listings" value={12} />);

  expect(screen.getByText('📋')).toBeInTheDocument();
  expect(screen.getByText('12')).toBeInTheDocument();
  expect(screen.getByText('Total Listings')).toBeInTheDocument();
});

test('StatCard shows 0 instead of hiding it', () => {
  render(<StatCard icon="📋" label="Total Listings" value={0} />);
  expect(screen.getByText('0')).toBeInTheDocument();
});

test('ActivityCard shows the text and time', () => {
  render(<ActivityCard activity={{ icon: '👀', text: 'Buyer viewed your listing', time: '2 hours ago' }} />);

  expect(screen.getByText('Buyer viewed your listing')).toBeInTheDocument();
  expect(screen.getByText('2 hours ago')).toBeInTheDocument();
});

describe('ListingCard', () => {
  const listing = { crop: 'Wheat', quantity: '500 kg', price: '₹2,450/q' };

  test.each([
    ['Active', 'badge-active'],
    ['Pending', 'badge-pending'],
    ['Sold', 'badge-sold'],
    ['Something new', 'badge-active'], // unknown status falls back
  ])('status "%s" gets the %s style', (status, className) => {
    render(<ListingCard listing={{ ...listing, status }} />);
    expect(screen.getByText(status)).toHaveClass('badge', className);
  });
});

describe('Avatar', () => {
  test.each([
    ['Ramesh Kumar', 'RK'],
    ['ramesh', 'R'],
    ['  Amit   Kumar  Singh ', 'AS'],
    ['   ', '?'],
  ])('"%s" becomes %s', (name, initials) => {
    render(<Avatar name={name} />);
    expect(screen.getByText(initials)).toBeInTheDocument();
  });
});

test('WeatherCard adds the units', () => {
  render(
    <WeatherCard
      weather={{ location: 'Punjab', temp: 28, condition: 'Cloudy', humidity: 65, wind: 12, rainChance: 30 }}
    />
  );

  expect(screen.getByText('28°C')).toBeInTheDocument();
  expect(screen.getByText('65%')).toBeInTheDocument();
  expect(screen.getByText('12 km/h')).toBeInTheDocument();
  expect(screen.getByText('30%')).toBeInTheDocument();
});

test('ForecastCard shows one day', () => {
  render(<ForecastCard day={{ day: 'Mon', temp: 28, condition: 'Sunny', icon: '☀️' }} />);
  expect(screen.getByText('Mon')).toBeInTheDocument();
  expect(screen.getByText('28°C')).toBeInTheDocument();
});

test('SchemeCard and CropGuideCard show their heading and main text', () => {
  render(
    <>
      <SchemeCard scheme={{ icon: '💰', name: 'PM-KISAN', benefit: '₹6,000 / year', description: 'Cash transfer.' }} />
      <CropGuideCard guide={{ image: '🌾', name: 'Wheat', season: 'Rabi', description: 'Cool weather.' }} />
    </>
  );

  expect(screen.getByRole('heading', { name: 'PM-KISAN' })).toBeInTheDocument();
  expect(screen.getByText('₹6,000 / year')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Wheat' })).toBeInTheDocument();
  expect(screen.getByText('🗓️ Rabi')).toBeInTheDocument();
});
