# Nouns API Documentation

## Overview

The Nouns API provides endpoints for retrieving Noun token metadata, auction information, and governance data.

## Base URL

```
https://api.nouns.wtf
```

## Authentication

The API is publicly accessible and does not require authentication for read operations.

## Endpoints

### Token Metadata

#### Get Token URI

```
GET /api/token/:id
```

Returns the metadata URI for a specific Noun token.

**Parameters:**
- `id` (integer, required): Token ID

**Response:**
```json
{
  "id": 123,
  "name": "Noun 123",
  "description": "Noun 123",
  "image": "data:image/svg+xml;base64,...",
  "attributes": [
    {
      "trait_type": "Background",
      "value": "D3D3D3"
    },
    {
      "trait_type": "Body",
      "value": "Yellow Skin"
    }
  ]
}
```

### Auction Data

#### Get Current Auction

```
GET /api/auction
```

Returns the current active auction.

**Response:**
```json
{
  "id": 1,
  "noun": {
    "id": 1,
    "seed": {
      "background": 0,
      "body": 1,
      "accessory": 2,
      "head": 3,
      "glasses": 4
    }
  },
  "amount": "15000000000000000000",
  "startTime": 1633024800,
  "endTime": 1633111200,
  "bidder": "0x1234...",
  "settled": false
}
```

#### Get Auction by ID

```
GET /api/auction/:id
```

Returns a specific auction by ID.

**Parameters:**
- `id` (integer, required): Auction ID

**Response:** Same as current auction

#### Get Auction History

```
GET /api/auctions?limit=10&offset=0
```

Returns paginated auction history.

**Parameters:**
- `limit` (integer, optional): Number of results (default: 10, max: 100)
- `offset` (integer, optional): Number of results to skip (default: 0)

**Response:**
```json
{
  "auctions": [...],
  "total": 250,
  "limit": 10,
  "offset": 0
}
```

### Governance

#### Get Proposals

```
GET /api/proposals?limit=10&offset=0
```

Returns paginated governance proposals.

**Parameters:**
- `limit` (integer, optional): Number of results
- `offset` (integer, optional): Offset for pagination

**Response:**
```json
{
  "proposals": [
    {
      "id": 1,
      "proposer": "0x1234...",
      "startBlock": 13000000,
      "endBlock": 13050000,
      "proposalThreshold": "25000000000000000000",
      "quorumVotes": "400000000000000000000",
      "eta": 0,
      "startTime": 1633024800,
      "endTime": 1633111200,
      "forVotes": "500000000000000000000",
      "againstVotes": "100000000000000000000",
      "abstainVotes": "50000000000000000000",
      "cancelled": false,
      "executed": false
    }
  ]
}
```

### Search

#### Search Nouns

```
GET /api/search?q=noun&limit=10
```

Search for Nouns by ID or traits.

**Parameters:**
- `q` (string, required): Search query
- `limit` (integer, optional): Max results (default: 10)

**Response:**
```json
{
  "results": [
    {
      "id": 123,
      "traits": {
        "background": "D3D3D3",
        "body": "Yellow Skin"
      }
    }
  ],
  "count": 1
}
```

## Response Codes

| Code | Meaning |
|------|---------|
| 200  | Success |
| 400  | Bad Request |
| 404  | Not Found |
| 429  | Rate Limited |
| 500  | Server Error |

## Rate Limiting

API requests are rate limited to **100 requests per minute** per IP address.

Rate limit headers:
- `X-RateLimit-Limit`: Max requests per minute
- `X-RateLimit-Remaining`: Requests remaining in current window
- `X-RateLimit-Reset`: Unix timestamp when limit resets

## Error Handling

All errors return JSON with the following format:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "status": 400
}
```

## Common Errors

### 404 Not Found
```json
{
  "error": "Token not found",
  "code": "TOKEN_NOT_FOUND",
  "status": 404
}
```

### 429 Rate Limited
```json
{
  "error": "Rate limit exceeded",
  "code": "RATE_LIMITED",
  "status": 429
}
```

## Data Types

### Noun
```json
{
  "id": 123,
  "owner": "0x1234...",
  "delegatedTo": "0x5678...",
  "votes": "100000000000000000000"
}
```

### Auction
```json
{
  "id": 1,
  "noun": { ... },
  "amount": "15000000000000000000",
  "bidder": "0x1234...",
  "startTime": 1633024800,
  "endTime": 1633111200,
  "settled": false
}
```

### Proposal
```json
{
  "id": 1,
  "proposer": "0x1234...",
  "description": "Proposal description",
  "startBlock": 13000000,
  "endBlock": 13050000,
  "forVotes": "500000000000000000000",
  "againstVotes": "100000000000000000000"
}
```

## Webhook Events

Subscribe to real-time events via webhooks.

### Supported Events

- `auction.created` - New auction started
- `auction.bid` - New bid placed
- `auction.settled` - Auction settled
- `proposal.created` - New proposal
- `vote.cast` - Vote cast
- `noun.transferred` - Noun transferred

### Example Webhook

```bash
curl -X POST https://your-endpoint.com \
  -H "Content-Type: application/json" \
  -H "X-Webhook-Signature: sha256=..." \
  -d '{
    "event": "auction.bid",
    "data": {
      "auctionId": 1,
      "bidder": "0x1234...",
      "amount": "15000000000000000000"
    }
  }'
```

## SDK Integration

### JavaScript/TypeScript

```typescript
import { NounsAPI } from '@nouns/sdk';

const api = new NounsAPI();
const noun = await api.getToken(123);
const auction = await api.getCurrentAuction();
```

### Python

```python
from nouns import NounsAPI

api = NounsAPI()
noun = api.get_token(123)
auction = api.get_current_auction()
```

## Examples

### Fetch Current Auction

```bash
curl https://api.nouns.wtf/api/auction
```

### Fetch Token Metadata

```bash
curl https://api.nouns.wtf/api/token/123
```

### Get Proposals with Filter

```bash
curl 'https://api.nouns.wtf/api/proposals?limit=5&offset=0'
```

## Changelog

### v1.0.0
- Initial API release
- Token and auction endpoints
- Governance proposals API
- Rate limiting enabled

## Support

For API support:
- GitHub Issues: [nouns-monorepo/issues](https://github.com/nouns-dao/nouns-monorepo/issues)
- Discord: [Nouns DAO Discord](https://discord.gg/nouns)
- Email: api-support@nouns.wtf

---

Last updated: December 2025
