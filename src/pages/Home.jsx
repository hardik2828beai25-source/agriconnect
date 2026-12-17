import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import farmerPhoto from '../assets/farmer-hero.png';
import { features, aboutStats, directConnectPoints } from '../data/mockData';

function Home() {
  return (
    <div>
      <div className="top-banner">
        <img
          src={farmerPhoto}
          alt="Farmer holding a wheat crop in his field"
        />
      </div>
      <Hero />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What You Can Do</span>
            <h2 className="section-title">Everything a farmer or buyer needs</h2>
            <p className="section-sub">
              Six core tools, built around the real questions farmers ask every season.
            </p>
          </div>

          {/* .map() turns the features array into 6 FeatureCard components */}
          <div className="grid grid-3">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="section direct-connect">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Core Mission</span>
            <h2 className="section-title">Farmer to buyer. Farmer to government. No middleman.</h2>
            <p className="section-sub">
              AgriConnect cuts out commission agents and brokers so farmers keep more of what they earn.
            </p>
          </div>

          <div className="grid grid-3">
            {directConnectPoints.map((point, index) => (
              <div key={index} className="card direct-connect-card">
                <span className="direct-connect-icon">{point.icon}</span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-stats">
        <div className="container">
          <div className="grid grid-4">
            {aboutStats.map((stat) => (
              <div key={stat.id} className="home-stat">
                <p className="home-stat-value">{stat.value}</p>
                <p className="home-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
