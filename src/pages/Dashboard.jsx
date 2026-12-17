import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import ListingCard from '../components/ListingCard';
import ActivityCard from '../components/ActivityCard';
import ProfileCard from '../components/ProfileCard';
import { useAuth } from '../context/AuthContext';
import { useListings } from '../context/ListingsContext';
import { dashboardStats, recentActivity } from '../data/mockData';

// The Dashboard is the user's profile page. Logged-out visitors are sent
// to the Login page.
function Dashboard() {
  const [activeTab, setActiveTab] = useState('listings');
  const { profile } = useAuth();
  const { myListings } = useListings();

  if (!profile) return <Navigate to="/login" replace />;

  const firstName = profile.name.trim().split(/\s+/)[0];

  // Convert saved listings into the shape ListingCard already displays.
  const listingCards = myListings.map((l) => ({
    id: l.id,
    crop: l.crop,
    quantity: `${l.quantityKg} kg · ${l.location}`,
    price: `₹${l.pricePerKg}/kg · Total ₹${l.total.toLocaleString('en-IN')}`,
    status: l.status,
  }));

  return (
    <div className="section">
      <div className="container">
        <div className="dashboard-header dashboard-header-row">
          <div>
            <h2 className="section-title">Welcome, {firstName} 👋</h2>
            <p className="section-sub">Here's a snapshot of your activity on AgriConnect.</p>
          </div>
          <Link to="/sell-crop" className="btn btn-gold">🌾 Sell Your Crop</Link>
        </div>

        <ProfileCard />

        <div className="grid grid-3 dashboard-stats">
          {dashboardStats.map((stat) => (
            <StatCard key={stat.id} icon={stat.icon} label={stat.label} value={stat.value} />
          ))}
        </div>

        <div className="dashboard-tabs">
          <button
            className={`dashboard-tab ${activeTab === 'listings' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('listings')}
          >
            My Crop Listings
          </button>
          <button
            className={`dashboard-tab ${activeTab === 'activity' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('activity')}
          >
            Recent Activity
          </button>
        </div>

        <div className="card dashboard-panel">
          {activeTab === 'listings' ? (
            listingCards.length > 0 ? (
              <div>
                {listingCards.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            ) : (
              <p className="empty-state">
                You haven't listed any crops yet. <Link to="/sell-crop">Sell your first crop</Link>.
              </p>
            )
          ) : (
            <div>
              {recentActivity.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
