/**
 * Shared type definitions for Nouns DAO
 * @packageDocumentation
 */

import { BigNumber } from 'ethers';

/**
 * Represents a Noun NFT seed containing trait indices
 */
export interface NounSeed {
  /** Background color index */
  background: number;
  /** Body trait index */
  body: number;
  /** Accessory trait index */
  accessory: number;
  /** Head trait index */
  head: number;
  /** Glasses trait index */
  glasses: number;
}

/**
 * Represents an active or historical auction
 */
export interface Auction {
  /** Noun token ID being auctioned */
  nounId: BigNumber;
  /** Current highest bid amount in wei */
  amount: BigNumber;
  /** Auction start timestamp */
  startTime: BigNumber;
  /** Auction end timestamp */
  endTime: BigNumber;
  /** Address of current highest bidder */
  bidder: string;
  /** Whether auction has been settled */
  settled: boolean;
}

/**
 * Represents a governance proposal
 */
export interface Proposal {
  /** Unique proposal identifier */
  id: BigNumber;
  /** Address that created the proposal */
  proposer: string;
  /** Number of votes required when proposal was created */
  proposalThreshold: BigNumber;
  /** Number of votes required for quorum */
  quorumVotes: BigNumber;
  /** Timestamp when proposal can be executed (0 if not queued) */
  eta: BigNumber;
  /** Block number when voting starts */
  startBlock: BigNumber;
  /** Block number when voting ends */
  endBlock: BigNumber;
  /** Total votes in favor */
  forVotes: BigNumber;
  /** Total votes against */
  againstVotes: BigNumber;
  /** Total abstain votes */
  abstainVotes: BigNumber;
  /** Whether proposal was canceled */
  canceled: boolean;
  /** Whether proposal was vetoed */
  vetoed: boolean;
  /** Whether proposal was executed */
  executed: boolean;
}

/**
 * Vote support type
 */
export enum VoteDirection {
  /** Vote against the proposal */
  Against = 0,
  /** Vote in favor of the proposal */
  For = 1,
  /** Abstain from voting */
  Abstain = 2,
}

/**
 * Proposal state enum
 */
export enum ProposalState {
  Pending = 'Pending',
  Active = 'Active',
  Canceled = 'Canceled',
  Defeated = 'Defeated',
  Succeeded = 'Succeeded',
  Queued = 'Queued',
  Expired = 'Expired',
  Executed = 'Executed',
  Vetoed = 'Vetoed',
}

/**
 * Represents a bid event
 */
export interface BidEvent {
  /** Noun token ID */
  nounId: BigNumber;
  /** Bidder address */
  bidder: string;
  /** Bid amount in wei */
  amount: BigNumber;
  /** Whether auction was extended */
  extended: boolean;
  /** Block number of bid */
  blockNumber: number;
  /** Transaction hash */
  transactionHash: string;
}

/**
 * Contract addresses by network
 */
export interface ContractAddresses {
  /** Nouns token contract address */
  nounsToken: string;
  /** Auction house contract address */
  nounsAuctionHouse: string;
  /** Descriptor contract address */
  nounsDescriptor: string;
  /** Seeder contract address */
  nounsSeeder: string;
  /** DAO proxy contract address */
  nounsDAOProxy: string;
  /** Executor (treasury) contract address */
  nounsDAOExecutor: string;
}

/**
 * Supported chain IDs
 */
export enum ChainId {
  Mainnet = 1,
  Goerli = 5,
  Sepolia = 11155111,
  Hardhat = 31337,
}

/**
 * Image data for SVG generation
 */
export interface ImageData {
  /** Color palette */
  palette: string[];
  /** Background colors */
  bgcolors: string[];
  /** Encoded image data by part type */
  images: {
    bodies: string[];
    accessories: string[];
    heads: string[];
    glasses: string[];
  };
}

/**
 * Encoded image part
 */
export interface EncodedImage {
  /** Filename or identifier */
  filename: string;
  /** Run-length encoded data */
  data: string;
}

/**
 * SVG part with positioning
 */
export interface SVGPart {
  /** Part image data */
  data: string;
  /** Color palette for part */
  palette: string[];
}

/**
 * Delegation event
 */
export interface DelegationEvent {
  /** Address doing the delegation */
  delegator: string;
  /** Previous delegate address */
  fromDelegate: string;
  /** New delegate address */
  toDelegate: string;
  /** Block number of delegation */
  blockNumber: number;
}

/**
 * Transfer event
 */
export interface TransferEvent {
  /** Sender address */
  from: string;
  /** Recipient address */
  to: string;
  /** Token ID transferred */
  tokenId: BigNumber;
  /** Block number of transfer */
  blockNumber: number;
  /** Transaction hash */
  transactionHash: string;
}

/**
 * Auction configuration parameters
 */
export interface AuctionConfig {
  /** Duration of each auction in seconds */
  duration: BigNumber;
  /** Minimum acceptable bid */
  reservePrice: BigNumber;
  /** Time extension on last-minute bids */
  timeBuffer: BigNumber;
  /** Minimum bid increment percentage */
  minBidIncrementPercentage: number;
}

/**
 * DAO configuration parameters
 */
export interface DAOConfig {
  /** Delay before voting begins (in blocks) */
  votingDelay: BigNumber;
  /** Duration of voting period (in blocks) */
  votingPeriod: BigNumber;
  /** Votes required to create proposal */
  proposalThreshold: BigNumber;
  /** Basis points for quorum calculation */
  quorumVotesBPS: number;
}

/**
 * Error types for better error handling
 */
export enum ErrorType {
  InsufficientFunds = 'INSUFFICIENT_FUNDS',
  BidTooLow = 'BID_TOO_LOW',
  AuctionExpired = 'AUCTION_EXPIRED',
  AuctionNotStarted = 'AUCTION_NOT_STARTED',
  Unauthorized = 'UNAUTHORIZED',
  InvalidProposal = 'INVALID_PROPOSAL',
  ProposalNotActive = 'PROPOSAL_NOT_ACTIVE',
  AlreadyVoted = 'ALREADY_VOTED',
  ContractPaused = 'CONTRACT_PAUSED',
}
