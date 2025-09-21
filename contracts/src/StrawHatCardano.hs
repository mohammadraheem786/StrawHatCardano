-- StrawHatCardano Smart Contract
-- IndiaCodex2025 Hackathon Project
-- 
-- This contract handles the core game logic for StrawHatCardano
-- including NFT minting, treasure hunting, and battles

{-# LANGUAGE DataKinds             #-}
{-# LANGUAGE DeriveAnyClass        #-}
{-# LANGUAGE DeriveGeneric         #-}
{-# LANGUAGE FlexibleContexts      #-}
{-# LANGUAGE NoImplicitPrelude     #-}
{-# LANGUAGE OverloadedStrings     #-}
{-# LANGUAGE ScopedTypeVariables   #-}
{-# LANGUAGE TemplateHaskell       #-}
{-# LANGUAGE TypeApplications      #-}
{-# LANGUAGE TypeFamilies          #-}
{-# LANGUAGE TypeOperators         #-}

module StrawHatCardano.Core where

import qualified PlutusTx
import           PlutusTx.Prelude
import qualified Plutus.Script.Utils.V2.Typed.Scripts as Scripts
import qualified Plutus.V2.Ledger.Api                  as PlutusV2

-- Data types for the game

-- Represents a pirate crew member NFT
data CrewMember = CrewMember
    { cmName     :: BuiltinByteString
    , cmRole     :: BuiltinByteString  
    , cmPower    :: Integer
    , cmDefense  :: Integer
    , cmSpeed    :: Integer
    , cmRarity   :: Integer -- 1=Common, 2=Rare, 3=Epic, 4=Legendary
    , cmSpecial  :: BuiltinByteString
    } deriving Show

-- Represents game actions
data GameAction = MintCrew CrewMember
                | TreasureHunt Integer -- stake amount
                | Battle Integer       -- opponent crew ID
                | Trade Integer Integer -- sell price, crew ID
    deriving Show

-- Datum for the contract state
data GameDatum = GameDatum
    { gdOwner       :: PlutusV2.PubKeyHash
    , gdCrewMembers :: [CrewMember]
    , gdBalance     :: Integer
    , gdLevel       :: Integer
    , gdExperience  :: Integer
    } deriving Show

-- Redeemer for contract interactions  
data GameRedeemer = GameRedeemer
    { grAction :: GameAction
    , grNonce  :: Integer
    } deriving Show

-- Make data types compatible with Plutus
PlutusTx.makeIsDataIndexed ''CrewMember [('CrewMember, 0)]
PlutusTx.makeIsDataIndexed ''GameAction [('MintCrew, 0), ('TreasureHunt, 1), ('Battle, 2), ('Trade, 3)]
PlutusTx.makeIsDataIndexed ''GameDatum [('GameDatum, 0)]
PlutusTx.makeIsDataIndexed ''GameRedeemer [('GameRedeemer, 0)]

-- Contract validator logic
{-# INLINABLE mkValidator #-}
mkValidator :: GameDatum -> GameRedeemer -> PlutusV2.ScriptContext -> Bool
mkValidator datum redeemer ctx = 
    case grAction redeemer of
        MintCrew crew -> validateMintCrew datum crew ctx
        TreasureHunt stake -> validateTreasureHunt datum stake ctx  
        Battle opponentId -> validateBattle datum opponentId ctx
        Trade price crewId -> validateTrade datum price crewId ctx

-- Validate crew member minting
{-# INLINABLE validateMintCrew #-}
validateMintCrew :: GameDatum -> CrewMember -> PlutusV2.ScriptContext -> Bool
validateMintCrew datum crew ctx =
    let mintPrice = case cmRarity crew of
                      1 -> 5_000_000  -- 5 ADA for Common
                      2 -> 15_000_000 -- 15 ADA for Rare  
                      3 -> 50_000_000 -- 50 ADA for Epic
                      4 -> 150_000_000 -- 150 ADA for Legendary
                      _ -> 5_000_000
        paidEnough = gdBalance datum >= mintPrice
    in traceIfFalse "Insufficient balance to mint crew" paidEnough

-- Validate treasure hunt
{-# INLINABLE validateTreasureHunt #-}
validateTreasureHunt :: GameDatum -> Integer -> PlutusV2.ScriptContext -> Bool
validateTreasureHunt datum stake ctx =
    let minStake = 2_000_000 -- 2 ADA minimum
        hasEnoughBalance = gdBalance datum >= stake
        validStakeAmount = stake >= minStake
    in traceIfFalse "Invalid treasure hunt stake" (hasEnoughBalance && validStakeAmount)

-- Validate battle
{-# INLINABLE validateBattle #-}
validateBattle :: GameDatum -> Integer -> PlutusV2.ScriptContext -> Bool  
validateBattle datum opponentId ctx =
    let entryFee = 1_000_000 -- 1 ADA
        hasEnoughBalance = gdBalance datum >= entryFee
        hasCrewMembers = not (null (gdCrewMembers datum))
    in traceIfFalse "Invalid battle conditions" (hasEnoughBalance && hasCrewMembers)

-- Validate trade
{-# INLINABLE validateTrade #-}
validateTrade :: GameDatum -> Integer -> Integer -> PlutusV2.ScriptContext -> Bool
validateTrade datum price crewId ctx =
    let minPrice = 1_000_000 -- 1 ADA minimum
        validPrice = price >= minPrice
        hasCrewMember = any (\crew -> True) (gdCrewMembers datum) -- Simplified check
    in traceIfFalse "Invalid trade parameters" (validPrice && hasCrewMember)

-- Compile the validator
data Game
instance Scripts.ValidatorTypes Game where
    type instance DatumType Game = GameDatum
    type instance RedeemerType Game = GameRedeemer

typedValidator :: Scripts.TypedValidator Game
typedValidator = Scripts.mkTypedValidator @Game
    $$(PlutusTx.compile [|| mkValidator ||])
    $$(PlutusTx.compile [|| wrap ||])
  where
    wrap = Scripts.mkUntypedValidator @GameDatum @GameRedeemer

-- Export the compiled validator
validator :: PlutusV2.Validator
validator = Scripts.validatorScript typedValidator

-- Script hash for reference
scriptHash :: PlutusV2.ScriptHash  
scriptHash = Scripts.validatorHash typedValidator