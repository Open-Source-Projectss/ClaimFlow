import { Keypair, Server, TransactionBuilder, Networks, Operation, Asset } from 'stellar-sdk';
import dotenv from 'dotenv';

dotenv.config();

const HORIZON_URL = process.env.STELLAR_HORIZON_URL || 'https://horizon-testnet.stellar.org';
const NETWORK = process.env.STELLAR_NETWORK || 'testnet';

export class StellarPaymentEngine {
  private server: Server;
  private sourceKeypair: Keypair;

  constructor() {
    this.server = new Server(HORIZON_URL);
    this.sourceKeypair = Keypair.fromSecret(process.env.STELLAR_SECRET_KEY!);
  }

  /**
   * Create a payment transaction for claim settlement
   */
  async createSettlementTransaction(
    destinationAddress: string,
    amount: string,
    assetCode: string = 'USDC'
  ): Promise<string> {
    try {
      const sourceAccount = await this.server.loadAccount(this.sourceKeypair.publicKey());

      const asset = new Asset(assetCode, this.sourceKeypair.publicKey());

      const transaction = new TransactionBuilder(sourceAccount, {
        fee: '100',
        networkPassphrase: NETWORK === 'mainnet' ? Networks.PUBLIC_NETWORK_PASSPHRASE : Networks.TESTNET_NETWORK_PASSPHRASE,
      })
        .addOperation(
          Operation.payment({
            destination: destinationAddress,
            asset,
            amount,
          })
        )
        .setTimeout(30)
        .build();

      transaction.sign(this.sourceKeypair);
      const result = await this.server.submitTransaction(transaction);

      return result.hash;
    } catch (error) {
      console.error('Settlement transaction failed:', error);
      throw error;
    }
  }

  /**
   * Create an escrow transaction for claim verification
   */
  async createEscrowTransaction(
    claimId: string,
    amount: string,
    hospitalAddress: string,
    insurerAddress: string
  ): Promise<string> {
    try {
      const sourceAccount = await this.server.loadAccount(this.sourceKeypair.publicKey());

      const transaction = new TransactionBuilder(sourceAccount, {
        fee: '100',
        networkPassphrase: NETWORK === 'mainnet' ? Networks.PUBLIC_NETWORK_PASSPHRASE : Networks.TESTNET_NETWORK_PASSPHRASE,
      })
        .addOperation(
          Operation.payment({
            destination: hospitalAddress,
            asset: new Asset('USDC', this.sourceKeypair.publicKey()),
            amount,
          })
        )
        .setTimeout(30)
        .build();

      transaction.sign(this.sourceKeypair);
      const result = await this.server.submitTransaction(transaction);

      return result.hash;
    } catch (error) {
      console.error('Escrow transaction failed:', error);
      throw error;
    }
  }

  /**
   * Get transaction status
   */
  async getTransactionStatus(transactionHash: string): Promise<any> {
    try {
      const transaction = await this.server.transactions().transaction(transactionHash).call();
      return {
        hash: transaction.hash,
        status: transaction.successful ? 'completed' : 'failed',
        ledger: transaction.ledger,
        createdAt: transaction.created_at,
      };
    } catch (error) {
      console.error('Failed to fetch transaction status:', error);
      throw error;
    }
  }
}

export default StellarPaymentEngine;
