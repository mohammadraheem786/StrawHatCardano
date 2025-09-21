# StrawHatCardano Technical Architecture

## IndiaCodex2025 Hackathon Project

### System Overview

StrawHatCardano is a decentralized gaming application built on the Cardano blockchain, featuring NFT-based crew management, treasure hunting mechanics, and a peer-to-peer marketplace.

### Architecture Diagram

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Blockchain    │
│   (React.js)    │◄──►│   (Node.js)     │◄──►│   (Cardano)     │
│                 │    │                 │    │                 │
│ • Wallet UI     │    │ • Game Logic    │    │ • Smart         │
│ • Game Pages    │    │ • API Routes    │    │   Contracts     │
│ • Marketplace   │    │ • Validation    │    │ • NFT Minting   │
│ • User Actions  │    │ • State Mgmt    │    │ • Transactions  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   External      │
                    │   Services      │
                    │                 │
                    │ • Blockfrost    │
                    │ • IPFS/Pinata   │
                    │ • Wallet APIs   │
                    └─────────────────┘
```

## Core Components

### 1. Frontend Application (React.js)

**Location**: `/frontend`
**Port**: 3000 (development)

#### Key Features:
- **Wallet Integration**: Connects to Cardano wallets (Nami, Eternl, Flint)
- **Game Interface**: Interactive crew management and battle systems
- **Marketplace**: NFT trading platform
- **Responsive Design**: Mobile-friendly pirate-themed UI

#### Technology Stack:
- React 18 with functional components and hooks
- React Router for navigation
- Lucid Cardano for blockchain interactions
- Axios for API communication
- CSS3 with modern animations

#### Key Files:
```
frontend/src/
├── components/
│   └── Navbar.js          # Navigation with wallet connection
├── pages/
│   ├── HomePage.js        # Landing page and game overview
│   ├── GamePage.js        # Main game interface
│   └── MarketplacePage.js # NFT marketplace
├── hooks/                 # Custom React hooks (future)
├── utils/                 # Utility functions
└── App.js                 # Main application component
```

### 2. Backend API (Node.js/Express)

**Location**: `/backend`
**Port**: 3001

#### Responsibilities:
- Game state management and validation
- API endpoints for frontend communication
- Blockchain interaction middleware
- Player statistics and leaderboards

#### Technology Stack:
- Node.js with Express.js framework
- CORS for cross-origin requests
- Helmet for security headers
- Morgan for request logging
- Dotenv for environment management

#### API Endpoints:
```
GET  /api/game/stats              # Global game statistics
GET  /api/game/crew/:playerId     # Player's crew information
POST /api/game/treasure-hunt      # Initiate treasure hunt
POST /api/game/battle             # Start battle
GET  /api/marketplace/nfts        # Available NFTs for trade
GET  /api/blockchain/network-info # Cardano network status
GET  /health                      # Health check endpoint
```

### 3. Smart Contracts (Plutus/Haskell)

**Location**: `/contracts`

#### Core Contract: StrawHatCardano.hs

**Purpose**: Handles on-chain game logic and asset management

#### Contract Functions:
- **MintCrew**: Creates new pirate NFTs with rarity-based pricing
- **TreasureHunt**: Manages staking mechanics and reward distribution  
- **Battle**: Validates battle conditions and outcomes
- **Trade**: Facilitates P2P NFT trading

#### Data Types:
```haskell
-- Crew member representation
data CrewMember = CrewMember
    { cmName     :: BuiltinByteString
    , cmRole     :: BuiltinByteString  
    , cmPower    :: Integer
    , cmDefense  :: Integer
    , cmSpeed    :: Integer
    , cmRarity   :: Integer
    , cmSpecial  :: BuiltinByteString
    }

-- Game state datum
data GameDatum = GameDatum
    { gdOwner       :: PubKeyHash
    , gdCrewMembers :: [CrewMember]
    , gdBalance     :: Integer
    , gdLevel       :: Integer
    , gdExperience  :: Integer
    }
```

### 4. Asset Management

**Location**: `/assets`

#### NFT Metadata:
- Standardized JSON metadata for each NFT type
- IPFS-compatible format for decentralized storage
- Comprehensive attribute system for game mechanics

#### Example Structure:
```json
{
  "name": "Captain Monkey D. Luffy",
  "description": "Legendary pirate captain...",
  "image": "ipfs://QmHash",
  "attributes": [
    {"trait_type": "Role", "value": "Captain"},
    {"trait_type": "Power", "value": 98}
  ]
}
```

## Game Economics

### Token Economics:
- **Native Token**: ADA (Cardano's native currency)
- **Minimum Stakes**: 2 ADA for treasure hunts, 1 ADA for battles
- **Minting Costs**: 5-150 ADA based on rarity
- **Marketplace Fees**: Future implementation

### Rarity Distribution:
- **Common (70%)**: 5 ADA minting cost
- **Rare (20%)**: 15 ADA minting cost  
- **Epic (8%)**: 50 ADA minting cost
- **Legendary (2%)**: 150 ADA minting cost

## Security Considerations

### Smart Contract Security:
- Input validation for all contract interactions
- Proper access control mechanisms
- Protection against common attack vectors
- Comprehensive testing suite

### Frontend Security:
- Wallet connection validation
- User input sanitization
- Secure API communication
- XSS protection measures

### Backend Security:
- Helmet.js for security headers
- CORS configuration
- Environment variable protection
- Rate limiting (future implementation)

## Scalability Architecture

### Current Scale:
- Demo/MVP suitable for hackathon demonstration
- Single-server backend deployment
- Client-side state management

### Future Scaling:
- Microservices architecture
- Redis for session management
- Database integration for user data
- CDN for asset delivery
- Load balancing for high availability

## Development Workflow

### Environment Setup:
1. Clone repository
2. Run `./scripts/setup.sh`
3. Configure `.env` file
4. Install Cardano wallet
5. Start development servers

### Testing Strategy:
- Unit tests for smart contracts
- API endpoint testing with Supertest
- Frontend component testing with React Testing Library
- Integration tests for wallet connections

### Deployment Pipeline:
- Development: Local servers
- Staging: Cardano testnet integration  
- Production: Cardano mainnet deployment

## Monitoring and Analytics

### Metrics Tracking:
- Player engagement statistics
- Transaction volume and success rates
- NFT marketplace activity
- Battle and treasure hunt outcomes

### Error Handling:
- Comprehensive error logging
- User-friendly error messages
- Graceful fallbacks for network issues
- Transaction failure recovery

## Future Enhancements

### Phase 2 Features:
- Advanced battle mechanics
- Guild system for team play
- Seasonal events and tournaments
- Cross-chain compatibility

### Technical Improvements:
- GraphQL API implementation
- Real-time multiplayer features
- Mobile app development
- Advanced analytics dashboard

---

## Hackathon Evaluation Criteria

### Innovation: ⭐⭐⭐⭐⭐
- Unique pirate theme combined with blockchain gaming
- Novel treasure hunting and battle mechanics
- Community-driven governance model

### Technical Implementation: ⭐⭐⭐⭐
- Full-stack Cardano integration
- Smart contract development
- Modern web technologies

### User Experience: ⭐⭐⭐⭐⭐
- Intuitive pirate-themed interface
- Engaging gameplay mechanics  
- Comprehensive onboarding

### Scalability: ⭐⭐⭐⭐
- Modular architecture design
- Blockchain-native scaling solutions
- Future enhancement roadmap

---

*Built with passion for the IndiaCodex2025 hackathon - Sailing the digital seas of innovation! ⚓🏴‍☠️*