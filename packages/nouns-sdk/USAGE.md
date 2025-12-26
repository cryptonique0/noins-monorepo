# Nouns SDK Usage Guide

## Installation

```bash
npm install @nouns/sdk
# or
yarn add @nouns/sdk
```

## Contract Instances

### Get Contract Instances

```typescript
import {
  ChainId,
  NounsTokenFactory,
  NounsAuctionHouseFactory,
  NounsDescriptorFactory,
  NounsSeederFactory,
  NounsDaoLogicV2Factory,
} from '@nouns/sdk';
import { providers } from 'ethers';

// Create provider
const provider = new providers.JsonRpcProvider('YOUR_RPC_URL');

// Get contract instances
const nounsToken = NounsTokenFactory.connect(
  '0x9C8fF314C9Bc7F6e59A9d9225Fb22946427eDC03',
  provider
);

const auctionHouse = NounsAuctionHouseFactory.connect(
  '0x830BD73E4184ceF73443C15111a1DF14e495C706',
  provider
);
```

### Using Contracts

```typescript
// Get current auction
const auction = await auctionHouse.auction();
console.log('Current Noun ID:', auction.nounId.toString());
console.log('Highest Bid:', ethers.utils.formatEther(auction.amount));
console.log('End Time:', new Date(auction.endTime.toNumber() * 1000));

// Place a bid
const bidAmount = ethers.utils.parseEther('1.5');
const tx = await auctionHouse.createBid(auction.nounId, {
  value: bidAmount,
});
await tx.wait();

// Get Noun owner
const owner = await nounsToken.ownerOf(1);
console.log('Noun #1 owner:', owner);

// Get voting power
const votes = await nounsToken.getCurrentVotes(owner);
console.log('Voting power:', votes.toString());
```

## Image Encoding and Decoding

### Encode PNG to RLE

```typescript
import { PNGCollectionEncoder } from '@nouns/sdk';
import { promises as fs } from 'fs';

async function encodePNGCollection() {
  const encoder = new PNGCollectionEncoder();
  
  // Read PNG files
  const bodies = await fs.readdir('./images/bodies');
  
  for (const filename of bodies) {
    const png = await fs.readFile(`./images/bodies/${filename}`);
    const encoded = encoder.encodeImage(png, {
      dataType: 'body',
      index: parseInt(filename.split('-')[0]),
    });
    console.log('Encoded:', filename, 'Size:', encoded.length);
  }
  
  return encoder.toJSON();
}
```

### Generate SVG from Parts

```typescript
import { ImageData, buildSVG } from '@nouns/sdk';

// Define parts for a Noun
const parts = {
  background: 0,
  body: 5,
  accessory: 12,
  head: 23,
  glasses: 8,
};

// Get image data
const { bgcolors, images } = ImageData;
const { palette } = images;

// Build SVG
const svg = buildSVG(parts, palette, bgcolors[parts.background]);
console.log(svg);

// Create data URI
const dataURI = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
```

## Governance Integration

### Read Proposals

```typescript
import { NounsDaoLogicV2Factory } from '@nouns/sdk';

const dao = NounsDaoLogicV2Factory.connect(
  '0x6f3E6272A167e8AcCb32072d08E0957F9c79223d',
  provider
);

// Get proposal count
const proposalCount = await dao.proposalCount();

// Get proposal details
const proposalId = 42;
const proposal = await dao.proposals(proposalId);

console.log({
  id: proposalId,
  proposer: proposal.proposer,
  description: await dao.getActions(proposalId),
  forVotes: ethers.utils.formatUnits(proposal.forVotes, 0),
  againstVotes: ethers.utils.formatUnits(proposal.againstVotes, 0),
  abstainVotes: ethers.utils.formatUnits(proposal.abstainVotes, 0),
});
```

### Create Proposal

```typescript
async function createProposal(signer) {
  const dao = NounsDaoLogicV2Factory.connect(DAO_ADDRESS, signer);
  
  // Check voting power
  const votes = await nounsToken.getCurrentVotes(await signer.getAddress());
  const threshold = await dao.proposalThreshold();
  
  if (votes.lt(threshold)) {
    throw new Error('Insufficient voting power to propose');
  }
  
  // Proposal actions
  const targets = ['0x...'];
  const values = ['0'];
  const signatures = ['transfer(address,uint256)'];
  const calldatas = [
    ethers.utils.defaultAbiCoder.encode(
      ['address', 'uint256'],
      ['0x...', '1000000000000000000']
    ),
  ];
  
  const tx = await dao.propose(
    targets,
    values,
    signatures,
    calldatas,
    'Transfer 1 ETH from treasury'
  );
  
  const receipt = await tx.wait();
  const proposalId = receipt.events?.find(e => e.event === 'ProposalCreated')?.args?.id;
  
  console.log('Created proposal:', proposalId.toString());
}
```

### Cast Vote

```typescript
async function vote(proposalId, support, signer) {
  const dao = NounsDaoLogicV2Factory.connect(DAO_ADDRESS, signer);
  
  // support: 0 = against, 1 = for, 2 = abstain
  const tx = await dao.castVote(proposalId, support);
  await tx.wait();
  
  console.log(`Voted ${support === 1 ? 'FOR' : 'AGAINST'} proposal ${proposalId}`);
}

// With reason
async function voteWithReason(proposalId, support, reason, signer) {
  const dao = NounsDaoLogicV2Factory.connect(DAO_ADDRESS, signer);
  
  const tx = await dao.castVoteWithReason(proposalId, support, reason);
  await tx.wait();
}
```

## Events and Listeners

### Listen to Auction Events

```typescript
// Listen for new bids
auctionHouse.on('AuctionBid', (nounId, sender, value, extended, event) => {
  console.log(`New bid on Noun ${nounId}:`, {
    bidder: sender,
    amount: ethers.utils.formatEther(value),
    extended,
  });
});

// Listen for auction settlements
auctionHouse.on('AuctionSettled', (nounId, winner, amount, event) => {
  console.log(`Noun ${nounId} sold:`, {
    winner,
    amount: ethers.utils.formatEther(amount),
  });
});

// Listen for new auctions
auctionHouse.on('AuctionCreated', (nounId, startTime, endTime, event) => {
  console.log(`New auction for Noun ${nounId}:`, {
    start: new Date(startTime.toNumber() * 1000),
    end: new Date(endTime.toNumber() * 1000),
  });
});
```

### Listen to Token Events

```typescript
// Listen for transfers
nounsToken.on('Transfer', (from, to, tokenId, event) => {
  console.log(`Noun ${tokenId} transferred:`, {
    from,
    to,
    blockNumber: event.blockNumber,
  });
});

// Listen for delegation changes
nounsToken.on('DelegateChanged', (delegator, fromDelegate, toDelegate, event) => {
  console.log(`Delegation changed:`, {
    delegator,
    from: fromDelegate,
    to: toDelegate,
  });
});
```

## Utility Functions

### Address Formatting

```typescript
import { shortAddress } from '@nouns/sdk/dist/utils';

const address = '0x1234567890123456789012345678901234567890';
console.log(shortAddress(address)); // 0x1234...7890
```

### Parse Seed

```typescript
function parseSeed(seed) {
  return {
    background: seed.background,
    body: seed.body,
    accessory: seed.accessory,
    head: seed.head,
    glasses: seed.glasses,
  };
}

const noun = await nounsToken.seeds(42);
console.log('Noun #42 traits:', parseSeed(noun));
```

## TypeScript Types

### Auction Type

```typescript
import { BigNumber } from 'ethers';

interface Auction {
  nounId: BigNumber;
  amount: BigNumber;
  startTime: BigNumber;
  endTime: BigNumber;
  bidder: string;
  settled: boolean;
}
```

### Seed Type

```typescript
interface Seed {
  background: number;
  body: number;
  accessory: number;
  head: number;
  glasses: number;
}
```

### Proposal Type

```typescript
interface Proposal {
  id: BigNumber;
  proposer: string;
  proposalThreshold: BigNumber;
  quorumVotes: BigNumber;
  eta: BigNumber;
  startBlock: BigNumber;
  endBlock: BigNumber;
  forVotes: BigNumber;
  againstVotes: BigNumber;
  abstainVotes: BigNumber;
  canceled: boolean;
  vetoed: boolean;
  executed: boolean;
}
```

## Advanced Usage

### Batch Queries

```typescript
import { Contract } from '@ethersproject/contracts';

async function batchGetNouns(tokenIds: number[]) {
  const multicall = new Contract(MULTICALL_ADDRESS, MULTICALL_ABI, provider);
  
  const calls = tokenIds.map(id => ({
    target: nounsToken.address,
    callData: nounsToken.interface.encodeFunctionData('ownerOf', [id]),
  }));
  
  const { returnData } = await multicall.aggregate(calls);
  
  return returnData.map(data =>
    nounsToken.interface.decodeFunctionResult('ownerOf', data)[0]
  );
}
```

### Error Handling

```typescript
try {
  const tx = await auctionHouse.createBid(auctionId, { value: bidAmount });
  await tx.wait();
} catch (error) {
  if (error.code === 'INSUFFICIENT_FUNDS') {
    console.error('Insufficient funds for bid');
  } else if (error.message.includes('Bid too low')) {
    console.error('Bid does not meet minimum increment');
  } else {
    console.error('Transaction failed:', error);
  }
}
```

## Testing

### Mock Contract Interactions

```typescript
import { MockProvider } from 'ethereum-waffle';
import { Contract } from 'ethers';

const [wallet] = new MockProvider().getWallets();
const mockToken = new Contract(ADDRESS, ABI, wallet);

// Test functions
await mockToken.mint();
```

## Resources

- [Ethers.js Documentation](https://docs.ethers.io/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Nouns DAO Documentation](https://nouns.wtf)

## Support

For issues or questions:
- Open an issue on GitHub
- Join the Nouns Discord
- Review existing examples in the monorepo
