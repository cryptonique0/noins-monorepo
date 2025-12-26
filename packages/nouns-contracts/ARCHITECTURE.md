# Nouns Contracts Architecture

## Overview

The Nouns contracts implement an innovative on-chain generative art system with an automated auction house and decentralized governance.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Nouns DAO System                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐      ┌──────────────┐                    │
│  │ NounsToken   │◄─────┤ NounsSeeder  │                    │
│  │   (ERC721)   │      │              │                    │
│  └──────┬───────┘      └──────────────┘                    │
│         │                                                    │
│         │ mints to                                          │
│         ▼                                                    │
│  ┌──────────────┐      ┌──────────────┐                    │
│  │NounsAuction  │◄─────┤NounsDescriptor│                   │
│  │    House     │      │   (Art)       │                   │
│  └──────┬───────┘      └──────────────┘                    │
│         │                                                    │
│         │ sends proceeds                                    │
│         ▼                                                    │
│  ┌──────────────┐                                           │
│  │   Treasury   │                                           │
│  │ (Executor)   │                                           │
│  └──────┬───────┘                                           │
│         │                                                    │
│         │ controlled by                                     │
│         ▼                                                    │
│  ┌──────────────┐                                           │
│  │NounsDAOProxy │                                           │
│  │(Governance)  │                                           │
│  └──────────────┘                                           │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Core Contracts

### NounsToken.sol

The main ERC721 token contract for Nouns.

**Key Features:**
- Inherits from ERC721 with voting extensions
- Mints one Noun per auction
- Every 10th Noun goes to Nounders
- Tokenized governance votes

**Important Functions:**
- `mint()`: Creates new Noun NFT
- `delegate()`: Delegate voting power
- `getVotes()`: Get voting power of address

### NounsAuctionHouse.sol

Manages the automated daily auctions.

**Key Features:**
- 24-hour auctions that automatically settle
- Creates new auction after settlement
- 2% minimum bid increment
- 15-minute extension on last-minute bids
- Sends proceeds to treasury

**Important Functions:**
- `createBid()`: Place bid on current auction
- `settleCurrentAndCreateNewAuction()`: Settle auction and start next
- `pause()/unpause()`: Emergency controls

**State Variables:**
- `duration`: Auction duration (24 hours)
- `reservePrice`: Minimum acceptable bid
- `timeBuffer`: Extension time on last-minute bids
- `minBidIncrementPercentage`: Minimum bid increase

### NounsDescriptor.sol

Generates Noun artwork and metadata.

**Key Features:**
- On-chain art storage using run-length encoding
- SVG generation
- Base64-encoded data URIs
- Gas-optimized art rendering

**Components:**
- Bodies
- Accessories
- Heads
- Glasses
- Backgrounds

**Important Functions:**
- `generateSVGImage()`: Creates SVG from parts
- `tokenURI()`: Generates ERC721 metadata
- `addManyBackgrounds()`, `addManyBodies()`, etc.: Add art parts

### NounsSeeder.sol

Deterministic pseudorandom trait selection.

**Key Features:**
- Generates seed from block hash
- Selects parts for each Noun
- Deterministic and verifiable

**Seed Structure:**
```solidity
struct Seed {
    uint48 background;
    uint48 body;
    uint48 accessory;
    uint48 head;
    uint48 glasses;
}
```

### NounsDAOLogic.sol

Implements governance with dynamic quorum.

**Key Features:**
- Proposal creation and voting
- Adjustable quorum based on participation
- Veto power for multisig (emergency)
- Vote refunds to encourage participation
- Forking mechanism for protocol exit

**Governance Parameters:**
- `proposalThreshold`: Votes needed to propose
- `quorumVotesBPS`: Dynamic quorum percentage
- `votingDelay`: Delay before voting starts
- `votingPeriod`: Duration of voting

**Vote States:**
- Pending
- Active
- Canceled
- Defeated
- Succeeded
- Queued
- Executed
- Vetoed

## Upgrade Pattern

Contracts use UUPS (Universal Upgradeable Proxy Standard) pattern:

```
User → Proxy → Implementation (Logic)
```

**Benefits:**
- Preserve contract address
- Update logic without migration
- Protect storage layout

## Security Considerations

### Access Control

- **Ownership**: Critical functions restricted to DAO
- **Pausability**: Emergency pause for auctions
- **Veto**: Nounders multisig can veto malicious proposals

### Economic Security

- **Minimum bid increment**: Prevents griefing
- **Time buffer**: Prevents sniping
- **Reserve price**: Ensures minimum value

### Upgrade Safety

- Storage layout preservation
- Initialization protection
- Timelock on governance changes

## Gas Optimization

- Run-length encoding for art
- Batch operations where possible
- Efficient data structures
- Minimal storage reads/writes

## Integration Points

### Frontend Integration

```typescript
import { NounsTokenFactory, NounsAuctionHouseFactory } from '@nouns/sdk';

const nounsToken = NounsTokenFactory.connect(address, provider);
const auction = NounsAuctionHouseFactory.connect(address, provider);
```

### Subgraph Queries

The subgraph indexes all contract events for efficient queries:

```graphql
query {
  auctions(first: 10, orderBy: endTime, orderDirection: desc) {
    id
    noun { id }
    amount
    winner { id }
  }
}
```

## Testing Strategy

### Unit Tests
- Individual function logic
- Edge cases and boundaries
- Access control

### Integration Tests
- Multi-contract workflows
- Auction lifecycle
- Governance proposals

### Fuzzing
- Random input testing
- Invariant checking

## Deployment Process

1. Deploy implementation contracts
2. Deploy proxies
3. Initialize proxies
4. Configure parameters
5. Populate descriptor with art
6. Transfer ownership to DAO
7. Verify on Etherscan

## Events

Key events for monitoring:

- `AuctionCreated`: New auction started
- `AuctionBid`: Bid placed
- `AuctionSettled`: Auction completed
- `ProposalCreated`: New governance proposal
- `VoteCast`: Vote on proposal
- `ProposalExecuted`: Proposal enacted

## Future Improvements

- Gas optimization opportunities
- Enhanced governance features
- Additional art traits
- Layer 2 deployment considerations

## Resources

- [EIP-721: Non-Fungible Token Standard](https://eips.ethereum.org/EIPS/eip-721)
- [OpenZeppelin Upgradeable Contracts](https://docs.openzeppelin.com/upgrades-plugins/1.x/)
- [Compound Governance](https://compound.finance/docs/governance)

---

For questions or clarifications, please open an issue or contact the development team.
