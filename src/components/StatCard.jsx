import './DashboardCards.css';

function StatCard({ icon, label, value }) {
  return (
    <div className="card stat-card">
      <span className="stat-icon">{icon}</span>
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export default StatCard;
