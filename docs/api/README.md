# StrawHatCardano API Documentation

## Overview
The StrawHatCardano API provides backend services for the pirate-themed Cardano blockchain game.

## Base URL
```
http://localhost:3001/api
```

## Authentication
Currently operating in demo mode. Wallet integration required for production transactions.

## Endpoints

### Game Statistics
```http
GET /api/game/stats
```

**Response:**
```json
{
  "totalPlayers": 1337,
  "totalCrewMembers": 8520,
  "totalTreasures": 2840,
  "totalBattles": 15670,
  "totalADAInCirculation": 245000
}
```

### Get Player Crew
```http
GET /api/game/crew/:playerId
```

**Parameters:**
- `playerId` (string): Unique player identifier

**Response:**
```json
{
  "playerId": "player123",
  "crew": [
    {
      "id": 1,
      "name": "Captain Luffy",
      "role": "Captain",
      "power": 95,
      "defense": 80,
      "speed": 90,
      "rarity": "legendary",
      "special": "Gum-Gum Powers"
    }
  ]
}
```

### Treasure Hunt
```http
POST /api/game/treasure-hunt
```

**Body:**
```json
{
  "playerId": "player123",
  "stakeAmount": 2000000
}
```

**Response:**
```json
{
  "success": true,
  "message": "Treasure found!",
  "reward": 5000000,
  "experience": 50,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Battle
```http
POST /api/game/battle
```

**Body:**
```json
{
  "playerId": "player123",
  "enemyId": "enemy456"
}
```

**Response:**
```json
{
  "victory": true,
  "message": "Victory! You defeated the enemy crew!",
  "reward": 3000000,
  "experience": 100,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Marketplace NFTs
```http
GET /api/marketplace/nfts
```

**Response:**
```json
{
  "nfts": [
    {
      "id": 1,
      "name": "Legendary Luffy",
      "type": "crew",
      "rarity": "legendary",
      "price": 50,
      "seller": "addr1...abc123",
      "metadata": {
        "power": 98,
        "special": "Gear Fifth"
      }
    }
  ]
}
```

### Blockchain Info
```http
GET /api/blockchain/network-info
```

**Response:**
```json
{
  "network": "testnet",
  "magic": 1,
  "blockfrostEndpoint": "https://cardano-testnet.blockfrost.io/api/v0",
  "status": "Connected to Cardano network"
}
```

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "error": "Bad Request",
  "message": "Invalid parameters provided"
}
```

### 404 Not Found
```json
{
  "error": "Route not found",
  "message": "The treasure you seek does not exist here, pirate!"
}
```

### 500 Internal Server Error
```json
{
  "error": "Something went wrong!",
  "message": "Internal server error"
}
```

## Rate Limiting
Currently no rate limiting is implemented in demo mode.

## SDK Integration
For frontend integration, use the provided React hooks and utilities in the `/frontend/src/hooks` directory.