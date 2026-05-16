# ClaimFlow

Stellar-powered hospital reimbursement platform for fast, transparent, and secure claim settlement between hospitals, insurers, and government schemes.

## Overview

This workspace contains the core components that power ClaimFlow's hospital reimbursement ecosystem:

- **frontend**: React dashboards for hospitals, insurers, and patients
- **backend**: Node.js APIs for claims, settlements, and authentication
- **contracts**: Stellar smart contracts for payment processing and settlement

## Key Features

- **Instant Claim Submission**: Real-time claim processing with automated validation
- **Transparent Tracking**: End-to-end claim status visibility
- **Fast Settlement**: Stellar-powered transactions in minutes, not months
- **Fraud Detection**: Automated anomaly detection and risk scoring
- **Multi-stakeholder Support**: Hospitals, insurers, government schemes, and patients
- **Batch Settlements**: Automatic grouping of claims by insurer
- **Dispute Workflow**: Hospital ↔ insurer communication for claim disputes

## Prerequisites

- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 14+
- Stellar CLI (soroban-cli)
- Rust (latest stable) - for contracts

## Installation

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start development environment
docker-compose up -d

# Run migrations
npm run db:migrate

# Start all services
npm run dev
```

## Project Structure

```
claimflow/
├── frontend/              # React dashboards & UI
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/               # Node.js APIs & business logic
│   ├── src/
│   │   ├── api/           # REST endpoints
│   │   ├── middleware/    # Express middleware
│   │   └── utils/         # Utilities
│   └── package.json
├── contracts/             # Stellar smart contracts
│   ├── src/
│   └── package.json
├── .github/workflows/     # CI/CD pipelines
├── docker-compose.yml     # Local development setup
└── package.json           # Root workspace config
```

## Components

### Frontend

React dashboards with TailwindCSS for hospitals, insurers, and patients.

**Key Pages:**
- Login page with authentication
- Dashboard with stats and activity
- Claims management interface
- Settlements tracking
- Responsive sidebar navigation

**Tech Stack:**
- React 18+
- TypeScript
- TailwindCSS
- React Router v6
- Vite

See [frontend/README.md](frontend/README.md) for detailed documentation.

### Backend

Node.js APIs for claims, settlements, and authentication.

**Key Features:**
- JWT-based authentic
  "description": "Emergency surgery",
  "documents": ["doc_id_1", "doc_id_2"]
}
```

**Get Claim**
```
GET /api/claims/:claimId
Authorization: Bearer <token>
```

**List Claims**
```
GET /api/claims?status=pending&hospitalId=hospital_456&limit=10&offset=0
Authorization: Bearer <token>
```

**Update Claim Status**
```
PATCH /api/claims/:claimId/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "approved|rejected|settled",
  "notes": "Claim approved for settlement"
}
```

### Settlements

**Create Settlement Batch**
```
POST /api/settlements/batch
Authorization: Bearer <token>
Content-Type: application/json

{
  "claimIds": ["claim_123", "claim_124"],
  "insurerId": "insurer_789"
}
```

**Get Settlement Batch**
```
GET /api/settlements/batch/:batchId
Authorization: Bearer <token>
```

**List Settlements**
```
GET /api/settlements?status=completed&insurerId=insurer_789&limit=10&offset=0
Authorization: Bearer <token>
```

**Get Settlement Status**
```
GET /api/settlements/:settlementId/status
Authorization: Bearer <token>
```

## Development

```bash
# Start development server with hot reload
npm run dev -w backend

# Run tests
npm run test -w backend

# Run linter
npm run lint -w backend

# Build for production
npm run build -w backend

# Start production server
npm run start -w backend
```

## Environment Variables

```
# Server
API_PORT=3000
API_HOST=localhost
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/claimflow

# Cache
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRY=7d

# Stellar
STELLAR_NETWORK=testnet
STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
STELLAR_ACCOUNT_ID=your_stellar_account_id
STELLAR_SECRET_KEY=your_stellar_secret_key

# Fraud Detection
FRAUD_DETECTION_ENABLED=true
FRAUD_THRESHOLD=0.7

# Logging
LOG_LEVEL=debug
LOG_FORMAT=json
```

## Database

### Migrations

```bash
# Run migrations
npm run db:migrate -w backend

# Run migrations in production
npm run db:migrate:prod -w backend

# Seed database with sample data
npm run db:seed -w backend
```

### Schema

The database includes tables for:
- Users (hospitals, insurers, government schemes)
- Claims (submitted claims with status tracking)
- Settlements (batch settlements and transactions)
- Audit logs (for compliance and tracking)

## Testing

```bash
# Run all tests
npm run test -w backend

# Run tests in watch mode
npm run test -w backend -- --watch

# Run tests with coverage
npm run test -w backend -- --coverage

# Run specific test file
npm run test -w backend -- claims.test.ts
```

## Logging

The backend uses Winston for structured logging:

```typescript
import { logger } from './utils/logger';

logger.info('User logged in', { userId: '123' });
logger.error('Database connection failed', { error: err });
logger.warn('High fraud score detected', { claimId: '456', score: 0.85 });
```

Logs are written to:
- Console (development)
- `logs/combined.log` (all logs)
- `logs/error.log` (errors only)

## Error Handling

All errors follow a standard format:

```json
{
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE",
    "timestamp": "2024-05-14T10:30:00Z"
  }
}
```

Common error codes:
- `INVALID_INPUT`: Request validation failed
- `UNAUTHORIZED`: Missing or invalid token
- `FORBIDDEN`: Insufficient permissions
- `NOT_FOUND`: Resource not found
- `CONFLICT`: Resource already exists
- `INTERNAL_ERROR`: Server error

## Performance

### Rate Limiting
- 100 requests per minute per IP
- 1000 requests per hour per authenticated user

### Pagination
- Default limit: 10
- Maximum limit: 100
- Default offset: 0

## Security

### Best Practices
1. Always verify JWT tokens before processing requests
2. Validate and sanitize all user inputs
3. Use parameterized queries to prevent SQL injection
4. Hash passwords with bcryptjs
5. Implement rate limiting
6. Log all sensitive operations
7. Use HTTPS in production

### Authentication Flow
1. User registers with email and password
2. Password is hashed with bcryptjs
3. User logs in and receives JWT token
4. Token is included in Authorization header for subsequent requests
5. Token is verified on each protected endpoint

## Deployment

### Docker

```bash
# Build Docker image
docker build -t claimflow-backend:latest -f backend/Dockerfile .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL=postgresql://... \
  -e REDIS_URL=redis://... \
  claimflow-backend:latest
```

### Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secret
- [ ] Enable HTTPS
- [ ] Configure database backups
- [ ] Set up monitoring and alerts
- [ ] Enable rate limiting
- [ ] Configure CORS properly
- [ ] Use environment variables for secrets

## Troubleshooting

**Database Connection Failed**
- Check DATABASE_URL is correct
- Verify PostgreSQL is running
- Check network connectivity

**Redis Connection Failed**
- Check REDIS_URL is correct
- Verify Redis is running
- Check network connectivity

**JWT Token Invalid**
- Verify JWT_SECRET is set correctly
- Check token hasn't expired
- Verify token format in Authorization header

**High Memory Usage**
- Check for memory leaks in long-running processes
- Monitor database connection pool
- Review logging configuration

## Contributing

See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](../LICENSE) for details.

---

Built with ❤️ for healthcare innovation
