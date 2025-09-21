import React, { useState, useEffect } from 'react';

const GamePage = () => {
  const [playerCrew, setPlayerCrew] = useState([]);
  const [playerStats, setPlayerStats] = useState({
    level: 1,
    experience: 0,
    treasuresFound: 0,
    battles: 0,
    adaBalance: 100
  });

  // Mock crew data
  useEffect(() => {
    setPlayerCrew([
      {
        id: 1,
        name: 'Captain Luffy',
        role: 'Captain',
        power: 95,
        defense: 80,
        speed: 90,
        special: 'Gum-Gum Powers',
        avatar: '👑'
      },
      {
        id: 2,
        name: 'Swordsman Zoro',
        role: 'Fighter',
        power: 98,
        defense: 85,
        speed: 85,
        special: 'Three-Sword Style',
        avatar: '⚔️'
      },
      {
        id: 3,
        name: 'Navigator Nami',
        role: 'Navigator',
        power: 70,
        defense: 75,
        speed: 88,
        special: 'Weather Manipulation',
        avatar: '🗺️'
      }
    ]);
  }, []);

  const startTreasureHunt = () => {
    if (playerStats.adaBalance >= 2) {
      const success = Math.random() > 0.5;
      const newStats = { ...playerStats };
      
      if (success) {
        newStats.treasuresFound += 1;
        newStats.experience += 50;
        newStats.adaBalance += 5;
        alert('🎉 Treasure hunt successful! You found a rare artifact and earned 5 ADA!');
      } else {
        newStats.adaBalance -= 2;
        newStats.experience += 10;
        alert('💔 Treasure hunt failed, but you gained some experience!');
      }
      
      setPlayerStats(newStats);
    } else {
      alert('Not enough ADA to start treasure hunt! You need at least 2 ADA.');
    }
  };

  const recruitCrewMember = () => {
    if (playerStats.adaBalance >= 5) {
      const newMembers = [
        { id: Date.now(), name: 'Sniper Usopp', role: 'Sniper', power: 75, defense: 65, speed: 80, special: 'Long Range', avatar: '🎯' },
        { id: Date.now() + 1, name: 'Cook Sanji', role: 'Cook', power: 92, defense: 80, speed: 95, special: 'Black Leg Style', avatar: '👨‍🍳' },
        { id: Date.now() + 2, name: 'Doctor Chopper', role: 'Doctor', power: 60, defense: 70, speed: 75, special: 'Medical Expert', avatar: '🩺' }
      ];
      
      const randomMember = newMembers[Math.floor(Math.random() * newMembers.length)];
      setPlayerCrew([...playerCrew, randomMember]);
      setPlayerStats({
        ...playerStats,
        adaBalance: playerStats.adaBalance - 5,
        experience: playerStats.experience + 25
      });
      
      alert(`🎉 Welcome aboard, ${randomMember.name}!`);
    } else {
      alert('Not enough ADA to recruit crew member! You need at least 5 ADA.');
    }
  };

  const challengeBattle = () => {
    if (playerStats.adaBalance >= 1) {
      const victory = Math.random() > 0.4;
      const newStats = { ...playerStats };
      
      if (victory) {
        newStats.battles += 1;
        newStats.experience += 100;
        newStats.adaBalance += 3;
        alert('⚔️ Victory! You defeated the enemy crew and earned 3 ADA!');
      } else {
        newStats.adaBalance -= 1;
        newStats.experience += 20;
        alert('💀 Defeat! You lost the battle but gained battle experience.');
      }
      
      setPlayerStats(newStats);
    } else {
      alert('Not enough ADA to enter battle! You need at least 1 ADA.');
    }
  };

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <h1 className="text-center">🏴‍☠️ Pirate Adventure Dashboard</h1>
      
      {/* Player Stats */}
      <div className="card">
        <h2>Captain's Stats</h2>
        <div className="stats">
          <div className="stat">
            <div className="stat-value">{playerStats.level}</div>
            <div className="stat-label">Level</div>
          </div>
          <div className="stat">
            <div className="stat-value">{playerStats.experience}</div>
            <div className="stat-label">Experience</div>
          </div>
          <div className="stat">
            <div className="stat-value">{playerStats.treasuresFound}</div>
            <div className="stat-label">Treasures</div>
          </div>
          <div className="stat">
            <div className="stat-value">{playerStats.battles}</div>
            <div className="stat-label">Battles Won</div>
          </div>
          <div className="stat">
            <div className="stat-value">{playerStats.adaBalance}</div>
            <div className="stat-label">ADA Balance</div>
          </div>
        </div>
      </div>

      <div className="game-board">
        {/* Crew Section */}
        <div className="card">
          <h3>Your Crew ({playerCrew.length}/10)</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {playerCrew.map(member => (
              <div key={member.id} className="crew-member">
                <div className="crew-avatar">{member.avatar}</div>
                <h4>{member.name}</h4>
                <p><strong>Role:</strong> {member.role}</p>
                <p><strong>Special:</strong> {member.special}</p>
                <div className="stats">
                  <div className="stat">
                    <div className="stat-value">{member.power}</div>
                    <div className="stat-label">Power</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">{member.defense}</div>
                    <div className="stat-label">Defense</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">{member.speed}</div>
                    <div className="stat-label">Speed</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" onClick={recruitCrewMember}>
            Recruit New Member (5 ADA)
          </button>
        </div>

        {/* Actions Section */}
        <div className="card">
          <h3>Available Actions</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <h4>🗺️ Treasure Hunt</h4>
              <p>Risk 2 ADA for a chance to find rare treasures and earn rewards!</p>
              <button className="btn btn-primary" onClick={startTreasureHunt}>
                Start Treasure Hunt (2 ADA)
              </button>
            </div>

            <div>
              <h4>⚔️ Challenge Battle</h4>
              <p>Fight other pirate crews to earn experience and ADA!</p>
              <button className="btn btn-secondary" onClick={challengeBattle}>
                Enter Battle (1 ADA)
              </button>
            </div>

            <div>
              <h4>🏝️ Explore Islands</h4>
              <p>Coming Soon: Navigate to mysterious islands with unique quests!</p>
              <button className="btn" style={{ opacity: 0.5 }} disabled>
                Explore (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Game Info */}
      <div className="card text-center">
        <h3>🎮 How to Play</h3>
        <p>
          Build your pirate crew, hunt for treasures, and battle other players! Each action costs ADA but can reward you with more ADA, experience, and rare items. 
          Connect your Cardano wallet to get started with real blockchain transactions!
        </p>
        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
          <strong>Demo Mode:</strong> This is currently running in demo mode. Connect a Cardano wallet to play with real transactions.
        </p>
      </div>
    </div>
  );
};

export default GamePage;