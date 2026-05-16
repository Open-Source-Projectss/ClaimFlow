# ClaimFlow Contracts

Stellar smart contracts for the ClaimFlow hospital reimbursement platform.

## Overview

This workspace contains the core smart contracts that power ClaimFlow's settlement and payment features:

- **payment_engine**: Handles settlement transactions and fund transfers
- **escrow**: Manages escrow accounts for claim verification
- **token_management**: Manages USDC and stablecoin operations
- **settlement_tracking**: Tracks settlement status and history

## Prerequisites

- Rust (latest stable version)
- Stellar CLI (soroban-cli)
- Cargo
- wasm32-unknown-unknown target

## Installation

```bash
# Install Soroban CLI
cargo install --locked --version 21.0.0 soroban-cli

# Add wasm target
rustup target add wasm32-unknown-unknown

# Install dependencies
npm install -w contracts

# Build all contracts
cargo build --release --target wasm32-unknown-unknown
```

## Project Structure

```
contracts/
├── src/
│   ├── index.ts          # Payment engine
│   └── deploy.ts         # Deployment script
├── Cargo.toml
├── package.json
├── tsconfig.json
└── .eslintrc.json
```

## Contracts

### Payment Engine

Handles settlement transactions on Stellar.

**Key Functions:**
- `createSettlementTransaction()`: Create a payment transaction for claim settlement
- `createEscrowTransaction()`: Create an escrow transaction for claim verification
- `getTransactionStatus()`: Get transaction status from Stellar

**Usage:**

```typescript
import StellarPaymentEngine from '@claimflow/contracts';

const engine = new StellarPaymentEngine();

// Create settlement transaction
const txHash = await engine.createSettlementTransaction(
  'GXXXXXXX...', // destination address
  '50000',       // amount
  'USDC'         // asset code
);

// Check transaction status
const status = await engine.getTransactionStatus(txHash);
```

## Development

```bash
# Start development
npm run dev -w contracts

# Build contracts
npm run build -w contracts

# Run tests
npm run test -w contracts

# Run linter
npm run lint -w contracts
```

## Deployment

### Testnet Deployment

```bash
# Deploy to testnet
npm run deploy:testnet -w contracts

# Or use the deploy script directly
ts-node contracts/src/deploy.ts --network testnet
```

### Mainnet Deployment

```bash
# Deploy to mainnet
npm run deploy:mainnet -w contracts

# Or use the deploy script directly
ts-node contracts/src/deploy.ts --network mainnet
```

## Environment Variables

```
# Stellar
STELLAR_NETWORK=testnet
STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
STELLAR_ACCOUNT_ID=your_stellar_account_id
STELLAR_SECRET_KEY=your_stellar_secret_key
```

## Compatibility

### Tested Versions
- **Stellar SDK**: 11.0.0
- **Soroban CLI**: 21.0.0
- **Rust Toolchain**: stable
- **Protocol Version**: Compatible with Stellar Protocol 20+

### Version Compatibility Matrix

| Component    | Version | Status        | Notes                    |
| ------------ | ------- | ------------- | ------------------------ |
| stellar-sdk  | 11.0.0  | ✅ Tested     | Current stable release   |
| soroban-cli  | 21.0.0  | ✅ Tested     | Matches SDK version      |
| Protocol 20  | -       | ✅ Compatible | Soroban Phase 1 features |
| Protocol 21+ | -       | ⚠️ Untested   | Should be compatible     |

### Upgrading to New Stellar Versions

When a new Stellar SDK or protocol version is released:

#### 1. Review Release Notes
Check the [Stellar SDK releases](https://github.com/stellar/js-stellar-sdk/releases) for:
- Breaking changes in contract APIs
- New features or optimizations
- Deprecated functions
- Protocol version requirements

#### 2. Update Dependencies
Update the SDK version in `contracts/package.json`:

```json
{
  "dependencies": {
    "stellar-sdk": "X.Y.Z"
  }
}
```

#### 3. Update Soroban CLI
```bash
cargo install --locked --version X.Y.Z soroban-cli
```

Verify installation:
```bash
soroban version
```

#### 4. Run Full Test Suite
```bash
# Clean build artifacts
cargo clean

# Run all tests
npm run test -w contracts
```

#### 5. Validate on Testnet
```bash
# Build contracts
npm run build -w contracts

# Deploy to testnet
npm run deploy:testnet -w contracts

# Test contract interactions
soroban contract invoke \
  --id <contract-id> \
  --source <your-key> \
  --network testnet \
  -- <function-name> <args>
```

#### 6. Check for Breaking Changes
Common breaking changes to watch for:
- **Transaction API changes**: New transaction builder patterns
- **Event emission**: Topic structure or data format changes
- **Authorization**: Auth context or signature verification changes
- **Numeric types**: Changes to amount handling or precision
- **Contract lifecycle**: Initialization or upgrade patterns

#### 7. Update Documentation
After successful validation:
- Update this compatibility section with new versions
- Document any migration steps
- Update code examples if APIs changed

### Known Breaking Changes

#### SDK 11.0.0 (Current)
No breaking changes from previous stable releases affecting these contracts.

#### Future Considerations
- **Protocol 21+**: May introduce new transaction types or fees
- **SDK 12.0.0+**: Monitor for changes to contract APIs or authorization flows

### Network Protocol Versions

The contracts are designed to be compatible with:
- **Testnet**: Currently running Protocol 20+
- **Mainnet**: Currently running Protocol 20+

Check current network protocol versions:

```bash
# Via Horizon API
curl https://horizon-testnet.stellar.org
```

### Troubleshooting Version Issues

**Build Errors After Upgrade:**
```bash
# Clear all caches
npm run clean -w contracts
rm -rf node_modules
npm install -w contracts

# Rebuild
npm run build -w contracts
```

**Deployment Issues:**
- Ensure CLI version matches SDK version
- Verify network is running compatible protocol version
- Check for new deployment flags or requirements

## Testing

```bash
# Run all tests
npm run test -w contracts

# Run tests in watch mode
npm run test -w contracts -- --watch

# Run specific test
npm run test -w contracts -- payment.test.ts
```

## Security

### Best Practices
1. Always verify transaction signatures
2. Validate all input parameters
3. Use secure key management
4. Implement rate limiting
5. Monitor transaction history
6. Regular security audits

### Key Management
- Never commit private keys to version control
- Use environment variables for secrets
- Rotate keys regularly
- Use hardware wallets for mainnet

## Gas Optimization

Stellar transactions have minimal gas costs. Optimize by:
- Batching multiple operations
- Minimizing transaction size
- Using efficient data structures
- Caching frequently accessed data

## Events

All contracts emit events for important state changes:

- **SettlementCreated**: Emitted when settlement transaction is created
- **SettlementCompleted**: Emitted when settlement is confirmed
- **EscrowCreated**: Emitted when escrow is created
- **EscrowReleased**: Emitted when escrow is released

## Examples

### Create Settlement Transaction

```typescript
import StellarPaymentEngine from '@claimflow/contracts';

const engine = new StellarPaymentEngine();

const txHash = await engine.createSettlementTransaction(
  'GXXXXXXX...', // hospital address
  '50000',       // amount in stroops
  'USDC'         // asset code
);

console.log('Settlement created:', txHash);
```

### Check Transaction Status

```typescript
const status = await engine.getTransactionStatus(txHash);

console.log('Status:', status.status);
console.log('Ledger:', status.ledger);
console.log('Created at:', status.createdAt);
```

## Deployment Checklist

- [ ] Review all contract code
- [ ] Run full test suite
- [ ] Validate on testnet
- [ ] Check gas costs
- [ ] Verify key management
- [ ] Set up monitoring
- [ ] Document deployment
- [ ] Plan rollback strategy

## Monitoring

Monitor deployed contracts for:
- Transaction failures
- Unusual activity patterns
- Performance degradation
- Security incidents

## Support

For issues or questions:
- Check [GitHub Issues](https://github.com/claimflow/claimflow/issues)
- Email: support@claimflow.io

## Contributing

See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](../LICENSE) for details.

---

Built with ❤️ for healthcare innovation
