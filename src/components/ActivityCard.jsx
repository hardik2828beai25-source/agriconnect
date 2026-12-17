import './DashboardCards.css';

function ActivityCard({ activity }) {
  return (
    <div className="activity-card">
      <span className="activity-icon">{activity.icon}</span>
      <div>
        <p className="activity-text">{activity.text}</p>
        <p className="activity-time">{activity.time}</p>
      </div>
    </div>
  );
}

export default ActivityCard;
