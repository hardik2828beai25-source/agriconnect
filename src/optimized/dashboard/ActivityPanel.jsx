import ActivityCard from '../../components/ActivityCard';
import { recentActivity } from '../../data/mockData';

function ActivityPanel() {
  return (
    <div className="card dashboard-panel">
      {recentActivity.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} />
      ))}
    </div>
  );
}

export default ActivityPanel;
