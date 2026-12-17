import { aboutStats } from '../data/mockData';

function About() {
  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">About AgriConnect</span>
          <h2 className="section-title">Why we built this</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h3>What AgriConnect is</h3>
            <p>
              AgriConnect is a digital platform concept that brings farmers,
              buyers, and agricultural information together in one place —
              instead of scattered across phone calls, middlemen, and
              guesswork.
            </p>

            <h3>The problem it aims to solve</h3>
            <p>
              Farmers often sell through multiple intermediaries, losing
              margin at every step, while lacking easy access to fair market
              prices, weather forecasts, and growing guidance when they need
              it most.
            </p>

            <h3>How it connects farmers and buyers</h3>
            <p>
              A shared marketplace lets farmers list what they're growing and
              buyers browse listings directly, shortening the distance
              between harvest and sale.
            </p>

            <h3>How technology can help agriculture</h3>
            <p>
              Simple, accessible tools — pricing dashboards, forecasts,
              structured knowledge — help farmers make informed decisions
              without needing specialized expertise.
            </p>
          </div>

          <div className="about-stats card">
            {aboutStats.map((stat) => (
              <div key={stat.id} className="about-stat">
                <p className="about-stat-value">{stat.value}</p>
                <p className="about-stat-label">{stat.label}</p>
              </div>
            ))}
            <p className="about-stats-note">Demonstration values only.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
