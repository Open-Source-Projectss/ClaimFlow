# ClaimFlow

Stellar-powered hospital reimbursement platform enabling fast, transparent, and secure claim settlement between hospitals, insurers, and government schemes.

## Overview

ClaimFlow is a monorepo containing three core components:

- **frontend**: React dashboards for hospitals, insurers, and patients
- **backend**: Node.js APIs for claims, settlements, and authentication
- **contracts**: Stellar smart contracts for payment processing

## Quick Start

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

Services will be available at:
- Frontend: http://localhost:3001
- Backend: http://localhost:3000
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Project Structure

```
claimflow/
├── frontend/              # React dashboards
├── backend/               # Node.js APIs
├── contracts/             # Stellar smart contracts
├── .github/workflows/     # CI/CD pipelines
├── docker-compose.yml     # Local development
└── package.json           # Root workspace
```

## Development

```bash
# Start all services
npm run dev

# Start individual services
npm run dev:frontend      # React app (port 3001)
npm run dev:backend       # API server (port 3000)
npm run dev:contracts     # Stellar contracts

# Run tests
npm run test

# Run linter
npm run lint

# Build all services
npm run build

# Format code
npm run format
```

## Key Features

- **Instant Claim Submission**: Real-time processing with automated validation
- **Transparent Tracking**: End-to-end claim status visibility
- **Fast Settlement**: Stellar-powered transactions in minutes
- **Fraud Detection**: Automated anomaly detection and risk scoring
- **Multi-stakeholder Support**: Hospitals, insurers, government schemes, patients
- **Batch Settlements**: Automatic grouping of claims by insurer
- **Dispute Workflow**: Hospital ↔ insurer communication

## Components

### Frontend
React dashboards with TailwindCSS for managing claims and settlements.
- **Tech**: React 18+, TypeScript, TailwindCSS, React Router, Vite
- **See**: [frontend/README.md](frontend/README.md)

### Backend
Node.js APIs for claims, settlements, and authentication.
- **Tech**: Node.js 18+, Express, TypeScript, PostgreSQL, Redis
- **See**: [backend/README.md](backend/README.md)

### Contracts
Stellar smart contracts for payment processing and settlement.
- **Tech**: Stellar SDK 11.0.0, TypeScript, Soroban CLI 21.0.0
- **See**: [contracts/README.md](contracts/README.md)

## Prerequisites

- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 14+
- Redis 7+
- Stellar CLI (soroban-cli)
- Rust (latest stable) - for contracts

## Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run tests with coverage
npm run test -- --coverage

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e
```

## Deployment

### Local Development
```bash
docker-compose up -d
```

### Production
```bash
# Build Docker images
docker build -t claimflow-frontend:latest -f frontend/Dockerfile .
docker build -t claimflow-backend:latest -f backend/Dockerfile .
docker build -t claimflow-contracts:latest -f contracts/Dockerfile .

# Deploy to Kubernetes
kubectl apply -f k8s/

# Run migrations
npm run db:migrate:prod
```

## Database

```bash
# Run migrations
npm run db:migrate

# Run migrations in production
npm run db:migrate:prod

# Seed database
npm run db:seed
```

## Environment Variables

```
# Server
API_PORT=3000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/claimflow
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your_jwt_secret_key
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

## Compatibility

### Tested Versions
- **Node.js**: 18.0.0+
- **React**: 18.0.0+
- **TypeScript**: 5.0.0+
- **PostgreSQL**: 14+
- **Redis**: 7+
- **Stellar SDK**: 11.0.0
- **Soroban CLI**: 21.0.0
- **Protocol Version**: Compatible with Stellar Protocol 20+

### Version Compatibility Matrix

| Component    | Version | Status        | Notes                    |
| ------------ | ------- | ------------- | ------------------------ |
| Node.js      | 18+     | ✅ Tested     | Current LTS              |
| React        | 18+     | ✅ Tested     | Latest stable            |
| TypeScript   | 5+      | ✅ Tested     | Current stable           |
| PostgreSQL   | 14+     | ✅ Tested     | Current stable           |
| Redis        | 7+      | ✅ Tested     | Current stable           |
| Stellar SDK  | 11.0.0  | ✅ Tested     | Current stable           |
| Soroban CLI  | 21.0.0  | ✅ Tested     | Matches SDK version      |
| Protocol 20  | -       | ✅ Compatible | Soroban Phase 1 features |
| Protocol 21+ | -       | ⚠️ Untested   | Should be compatible     |

## Upgrading Dependencies

```bash
# 1. Review release notes for breaking changes
# 2. Update dependencies
npm install

# 3. Run full test suite
npm run test

# 4. Validate on testnet
npm run build
npm run deploy:testnet -w contracts

# 5. Update documentation
```

## Security

### Best Practices
1. Always verify JWT tokens before processing requests
2. Validate and sanitize all user inputs
3. Use parameterized queries to prevent SQL injection
4. Hash passwords with bcryptjs
5. Implement rate limiting on all endpoints
6. Log all sensitive operations
7. Use HTTPS in production
8. Monitor for suspicious activity

### Key Management
- Never commit private keys to version control
- Use environment variables for secrets
- Rotate keys regularly
- Use hardware wallets for mainnet

### Reporting Security Issues
If you discover a security vulnerability, please email security@claimflow.io instead of using the public issue tracker.

## Roadmap

### Phase 1 (MVP) ✅
- [x] Core settlement engine
- [x] Basic claim submission
- [x] Stellar integration
- [x] Hospital dashboard
- [x] Insurer portal

### Phase 2
- [ ] Smart settlement batches
- [ ] Claim dispute workflow
- [ ] Doctor verification signatures
- [ ] Advanced fraud detection

### Phase 3
- [ ] FHIR/HL7 interoperability
- [ ] NHIA integration
- [ ] NGN stablecoin support
- [ ] Mobile app (React Native)

### Phase 4
- [ ] AI-powered claim optimization
- [ ] Predictive analytics
- [ ] Multi-country support
- [ ] Enterprise features

## Documentation

- **[Frontend README](frontend/README.md)** - React dashboards and UI
- **[Backend README](backend/README.md)** - APIs and business logic
- **[Contracts README](contracts/README.md)** - Stellar smart contracts
- **[Contributing Guide](CONTRIBUTING.md)** - How to contribute

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Support

- Issues: [GitHub Issues](https://github.com/claimflow/claimflow/issues)
- Email: support@claimflow.io

---

Built with ❤️ for healthcare innovation
