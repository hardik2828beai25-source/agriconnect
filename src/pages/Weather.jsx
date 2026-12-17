import WeatherCard, { ForecastCard } from '../components/WeatherCard';
import { weatherToday, weatherForecast } from '../data/mockData';

function Weather() {
  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Weather Information</span>
          <h2 className="section-title">Plan your fieldwork around the forecast</h2>
          <p className="section-sub">Mock weather data — not connected to a live weather API.</p>
        </div>

        <div className="weather-layout">
          <WeatherCard weather={weatherToday} />

          <div>
            <h3 className="forecast-title">5-Day Forecast</h3>
            <div className="grid grid-4 forecast-grid">
              {weatherForecast.map((day, index) => (
                <ForecastCard key={index} day={day} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Weather;
