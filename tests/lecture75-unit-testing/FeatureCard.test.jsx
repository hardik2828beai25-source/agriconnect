// Lecture 75 — unit tests for FeatureCard.
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import FeatureCard from '../../src/components/FeatureCard';
import { features } from '../../src/data/mockData';

// FeatureCard renders a <Link>, which needs a router around it.
const renderCard = (props) => render(<FeatureCard {...props} />, { wrapper: MemoryRouter });

test.each(features)('renders the "$title" card from mockData', (feature) => {
  renderCard(feature);

  expect(screen.getByRole('heading', { name: feature.title, level: 3 })).toBeInTheDocument();
  expect(screen.getByText(feature.description)).toBeInTheDocument();
  expect(screen.getByText(feature.icon)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: `${feature.linkText} →` })).toHaveAttribute('href', feature.link);
});

test('has exactly one link', () => {
  renderCard(features[0]);
  expect(screen.getAllByRole('link')).toHaveLength(1);
});

test('shows special characters as text, not as HTML', () => {
  renderCard({ ...features[0], title: '<b>Seeds</b> & Tools' });
  expect(screen.getByRole('heading')).toHaveTextContent('<b>Seeds</b> & Tools');
});

test('still renders when the description is missing', () => {
  renderCard({ ...features[0], description: undefined });
  expect(screen.getByRole('heading', { name: features[0].title })).toBeInTheDocument();
});
