import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>⚓ Welcome to StrawHatCardano! 🏴‍☠️</h1>
          <p>
            Join the Straw Hat Pirates on an epic blockchain adventure! 
            Hunt for digital treasures, battle other crews, and explore the vast digital seas of Cardano.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/game" className="btn btn-primary">
              Start Your Adventure
            </Link>
            <Link to="/marketplace" className="btn btn-secondary">
              Explore Marketplace
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container">
        <div className="features">
          <div className="card feature-card">
            <div className="feature-icon">🏴‍☠️</div>
            <h3>Create Your Crew</h3>
            <p>
              Mint unique pirate NFTs and build your legendary crew. Each member has special abilities 
              and can help you in different adventures across the Cardano blockchain.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">🗺️</div>
            <h3>Hunt for Treasures</h3>
            <p>
              Stake ADA to participate in treasure hunting expeditions. Discover rare artifacts, 
              valuable tokens, and legendary items hidden across the digital seas.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">⚔️</div>
            <h3>Epic Battles</h3>
            <p>
              Challenge other pirate crews in strategic battles. Use your crew's unique abilities 
              to outwit opponents and claim victory on the high seas.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">🏪</div>
            <h3>Trade & Marketplace</h3>
            <p>
              Buy, sell, and trade your pirate crew members and treasures with other players. 
              Build your reputation as the most feared pirate on Cardano!
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">🌊</div>
            <h3>Explore Islands</h3>
            <p>
              Navigate through mysterious islands, each with unique challenges and rewards. 
              Discover hidden quests and unlock new areas of the digital world.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">🏛️</div>
            <h3>Community Governance</h3>
            <p>
              Vote on game development decisions and help shape the future of StrawHatCardano. 
              True pirates have a say in their destiny!
            </p>
          </div>
        </div>
      </section>

      {/* Hackathon Info */}
      <section className="container">
        <div className="card text-center">
          <h2>🏆 IndiaCodex2025 Hackathon Project</h2>
          <p>
            This project was built for the IndiaCodex2025 hackathon, showcasing the power of 
            Cardano blockchain technology in creating immersive gaming experiences. 
            It demonstrates practical applications of NFTs, DeFi mechanics, and decentralized governance 
            in a fun, engaging pirate-themed adventure game.
          </p>
          <div className="stats">
            <div className="stat">
              <div className="stat-value">100%</div>
              <div className="stat-label">Decentralized</div>
            </div>
            <div className="stat">
              <div className="stat-value">∞</div>
              <div className="stat-label">Adventures</div>
            </div>
            <div className="stat">
              <div className="stat-value">🌟</div>
              <div className="stat-label">Dream Big</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;