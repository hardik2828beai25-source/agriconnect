import './DashboardCards.css';

// Maps a listing's status string to a badge style, so the JSX below
// stays clean instead of a long chain of if/else statements.
const statusClass = {
  Active: 'badge-active',
  Pending: 'badge-pending',
  Sold: 'badge-sold',
};

function ListingCard({ listing }) {
  return (
    <div className="listing-card">
      <div>
        <p className="listing-crop">{listing.crop}</p>
        <p className="listing-meta">{listing.quantity} · {listing.price}</p>
      </div>
      <span className={`badge ${statusClass[listing.status] || 'badge-active'}`}>
        {listing.status}
      </span>
    </div>
  );
}

export default ListingCard;
