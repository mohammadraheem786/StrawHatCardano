const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    message: '🏴‍☠️ Welcome to StrawHatCardano API!',
    version: '1.0.0',
    hackathon: 'IndiaCodex2025',
    status: 'Sailing the Digital Seas ⚓'
  });
});

// Game routes
app.get('/api/game/stats', (req, res) => {
  res.json({
    totalPlayers: 1337,
    totalCrewMembers: 8520,
    totalTreasures: 2840,
    totalBattles: 15670,
    totalADAInCirculation: 245000
  });
});

app.get('/api/game/crew/:playerId', (req, res) => {
  const { playerId } = req.params;
  
  // Mock crew data
  res.json({
    playerId,
    crew: [
      {
        id: 1,
        name: 'Captain Luffy',
        role: 'Captain',
        power: 95,
        defense: 80,
        speed: 90,
        rarity: 'legendary',
        special: 'Gum-Gum Powers'
      },
      {
        id: 2,
        name: 'Swordsman Zoro',
        role: 'Fighter',
        power: 98,
        defense: 85,
        speed: 85,
        rarity: 'epic',
        special: 'Three-Sword Style'
      }
    ]
  });
});

// Marketplace routes
app.get('/api/marketplace/nfts', (req, res) => {
  res.json({
    nfts: [
      {
        id: 1,
        name: 'Legendary Luffy',
        type: 'crew',
        rarity: 'legendary',
        price: 50,
        seller: 'addr1...abc123',
        metadata: {
          power: 98,
          special: 'Gear Fifth'
        }
      },
      {
        id: 2,
        name: 'Ancient Treasure Map',
        type: 'item',
        rarity: 'rare',
        price: 25,
        seller: 'addr1...def456',
        metadata: {
          description: 'Leads to hidden treasure vault'
        }
      }
    ]
  });
});

// Treasure hunt route
app.post('/api/game/treasure-hunt', (req, res) => {
  const { playerId, stakeAmount } = req.body;
  
  // Simulate treasure hunt logic
  const success = Math.random() > 0.5;
  const reward = success ? stakeAmount * 2.5 : 0;
  
  res.json({
    success,
    message: success ? 'Treasure found!' : 'Hunt failed, better luck next time!',
    reward,
    experience: success ? 50 : 10,
    timestamp: new Date().toISOString()
  });
});

// Battle route
app.post('/api/game/battle', (req, res) => {
  const { playerId, enemyId } = req.body;
  
  // Simulate battle logic
  const victory = Math.random() > 0.4;
  const reward = victory ? 3 : 0;
  
  res.json({
    victory,
    message: victory ? 'Victory! You defeated the enemy crew!' : 'Defeat! You lost the battle.',
    reward,
    experience: victory ? 100 : 20,
    timestamp: new Date().toISOString()
  });
});

// Cardano blockchain interaction routes
app.get('/api/blockchain/network-info', (req, res) => {
  res.json({
    network: process.env.CARDANO_NETWORK || 'testnet',
    magic: process.env.CARDANO_MAGIC || 1,
    blockfrostEndpoint: process.env.CARDANO_GRAPHQL_ENDPOINT,
    status: 'Connected to Cardano network'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: 'The treasure you seek does not exist here, pirate!'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🏴‍☠️ StrawHatCardano API server is sailing on port ${PORT}`);
  console.log(`🌊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`⚓ Network: ${process.env.CARDANO_NETWORK || 'testnet'}`);
  console.log(`🚀 IndiaCodex2025 Hackathon Project Ready!`);
});

module.exports = app;