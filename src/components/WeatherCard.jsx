import './WeatherCard.css';

// Main "today" weather card — takes the whole weather object as one prop.
function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <div className="weather-card-top">
        <div>
          <p className="weather-location">📍 {weather.location}</p>
          <p className="weather-condition">{weather.condition}</p>
        </div>
        <p className="weather-temp">{weather.temp}°C</p>
      </div>

      <div className="weather-stats">
        <div className="weather-stat">
          <span className="weather-stat-label">Humidity</span>
          <span className="weather-stat-value">{weather.humidity}%</span>
        </div>
        <div className="weather-stat">
          <span className="weather-stat-label">Wind</span>
          <span className="weather-stat-value">{weather.wind} km/h</span>
        </div>
        <div className="weather-stat">
          <span className="weather-stat-label">Rain Chance</span>
          <span className="weather-stat-value">{weather.rainChance}%</span>
        </div>
      </div>
      <p className="weather-disclaimer">Sample data for prototype purposes only.</p>
    </div>
  );
}

// Small reusable forecast card, one per day.
export function ForecastCard({ day }) {
  return (
    <div className="card forecast-card">
      <p className="forecast-day">{day.day}</p>
      <p className="forecast-icon">{day.icon}</p>
      <p className="forecast-temp">{day.temp}°C</p>
      <p className="forecast-condition">{day.condition}</p>
    </div>
  );
}

export default WeatherCard;
