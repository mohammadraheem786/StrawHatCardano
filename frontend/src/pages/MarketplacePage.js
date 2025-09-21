import React, { useState, useEffect } from 'react';

const MarketplacePage = () => {
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock marketplace data
    setTimeout(() => {
      setNfts([
        {
          id: 1,
          name: 'Legendary Luffy',
          type: 'crew',
          rarity: 'legendary',
          price: 50,
          power: 98,
          special: 'Gear Fifth',
          avatar: '👑',
          seller: 'addr1...abc123'
        },
        {
          id: 2,
          name: 'Ancient Treasure Map',
          type: 'item',
          rarity: 'rare',
          price: 25,
          description: 'Leads to hidden treasure vault',
          avatar: '🗺️',
          seller: 'addr1...def456'
        },
        {
          id: 3,
          name: 'Zoro\'s Sacred Sword',
          type: 'weapon',
          rarity: 'epic',
          price: 75,
          power: 95,
          special: 'Three-Sword Style Boost',
          avatar: '⚔️',
          seller: 'addr1...ghi789'
        },
        {
          id: 4,
          name: 'Nami\'s Weather Staff',
          type: 'weapon',
          rarity: 'rare',
          price: 30,
          power: 80,
          special: 'Storm Control',
          avatar: '🌪️',
          seller: 'addr1...jkl012'
        },
        {
          id: 5,
          name: 'Golden Treasure Chest',
          type: 'item',
          rarity: 'legendary',
          price: 100,
          description: 'Contains random rare rewards',
          avatar: '💰',
          seller: 'addr1...mno345'
        },
        {
          id: 6,
          name: 'Pirate Ship Upgrade',
          type: 'ship',
          rarity: 'epic',
          price: 80,
          description: 'Increases exploration success rate',
          avatar: '🚢',
          seller: 'addr1...pqr678'
        },
        {
          id: 7,
          name: 'Rookie Pirate',
          type: 'crew',
          rarity: 'common',
          price: 5,
          power: 45,
          special: 'Basic Attack',
          avatar: '🏴‍☠️',
          seller: 'addr1...stu901'
        },
        {
          id: 8,
          name: 'Devil Fruit Fragment',
          type: 'item',
          rarity: 'epic',
          price: 60,
          description: 'Enhances crew member abilities',
          avatar: '🍎',
          seller: 'addr1...vwx234'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredNfts = filter === 'all' ? nfts : nfts.filter(nft => nft.type === filter);

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'legendary': return '#ff6b35';
      case 'epic': return '#9b59b6';
      case 'rare': return '#3498db';
      case 'common': return '#95a5a6';
      default: return '#95a5a6';
    }
  };

  const buyNft = (nft) => {
    alert(`Purchase initiated for ${nft.name}!\n\nPrice: ${nft.price} ADA\nNote: This would normally create a Cardano transaction. Connect your wallet for real purchases.`);
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '40px' }}>
        <div className="loading">
          <h2>🏴‍☠️ Loading Pirate Marketplace...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '40px' }}>
      <h1 className="text-center">🏪 Pirate Marketplace</h1>
      <p className="text-center" style={{ marginBottom: '40px' }}>
        Trade crew members, weapons, and treasures with fellow pirates!
      </p>

      {/* Filter Buttons */}
      <div className="text-center" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'inline-flex', gap: '15px', flexWrap: 'wrap' }}>
          <button 
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('all')}
          >
            All Items ({nfts.length})
          </button>
          <button 
            className={`btn ${filter === 'crew' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('crew')}
          >
            Crew Members ({nfts.filter(n => n.type === 'crew').length})
          </button>
          <button 
            className={`btn ${filter === 'weapon' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('weapon')}
          >
            Weapons ({nfts.filter(n => n.type === 'weapon').length})
          </button>
          <button 
            className={`btn ${filter === 'item' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('item')}
          >
            Items ({nfts.filter(n => n.type === 'item').length})
          </button>
          <button 
            className={`btn ${filter === 'ship' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter('ship')}
          >
            Ships ({nfts.filter(n => n.type === 'ship').length})
          </button>
        </div>
      </div>

      {/* Marketplace Grid */}
      <div className="marketplace-grid">
        {filteredNfts.map(nft => (
          <div key={nft.id} className="nft-card">
            <div className="nft-image">
              <span style={{ fontSize: '4rem' }}>{nft.avatar}</span>
            </div>
            <div className="nft-details">
              <h3 className="nft-name">{nft.name}</h3>
              
              <div style={{ 
                display: 'inline-block', 
                padding: '4px 12px', 
                borderRadius: '20px', 
                fontSize: '0.8rem',
                marginBottom: '10px',
                backgroundColor: getRarityColor(nft.rarity),
                color: 'white',
                textTransform: 'capitalize'
              }}>
                {nft.rarity}
              </div>
              
              <p style={{ fontSize: '0.9rem', marginBottom: '15px' }}>
                {nft.description || `${nft.special || 'Special ability included'}`}
              </p>
              
              {nft.power && (
                <div style={{ marginBottom: '15px' }}>
                  <small style={{ color: 'rgba(255,255,255,0.7)' }}>Power: </small>
                  <strong style={{ color: '#ffd93d' }}>{nft.power}</strong>
                </div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="nft-price">{nft.price} ADA</div>
                <button 
                  className="btn btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                  onClick={() => buyNft(nft)}
                >
                  Buy Now
                </button>
              </div>
              
              <div style={{ marginTop: '10px', fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>
                Seller: {nft.seller.slice(0, 10)}...{nft.seller.slice(-6)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredNfts.length === 0 && (
        <div className="card text-center">
          <h3>🏴‍☠️ No Items Found</h3>
          <p>No items match your current filter. Try selecting a different category!</p>
        </div>
      )}

      {/* Marketplace Info */}
      <div className="card">
        <h3>🎯 Marketplace Features</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div>
            <h4>⚡ Instant Transactions</h4>
            <p>All trades are secured by Cardano smart contracts with instant settlement.</p>
          </div>
          <div>
            <h4>🔒 Secure Trading</h4>
            <p>Your assets are protected by blockchain technology and cannot be counterfeited.</p>
          </div>
          <div>
            <h4>📈 Price Discovery</h4>
            <p>Market-driven pricing ensures fair value for all pirate treasures and crew members.</p>
          </div>
          <div>
            <h4>🌐 Global Access</h4>
            <p>Trade with pirates from around the world, 24/7 accessibility.</p>
          </div>
        </div>
      </div>

      <div className="card text-center">
        <h4>🚀 Ready to Trade?</h4>
        <p>
          Connect your Cardano wallet to start buying and selling in the pirate marketplace. 
          Build your legendary crew and collect rare treasures!
        </p>
        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
          <strong>Demo Mode:</strong> Transactions shown are simulated. Connect wallet for real trading.
        </p>
      </div>
    </div>
  );
};

export default MarketplacePage;