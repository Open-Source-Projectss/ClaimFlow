import { Keypair, Server, TransactionBuilder, Networks, Operation, Asset } from 'stellar-sdk';
import dotenv from 'dotenv';

dotenv.config();

const args = process.argv.slice(2);
const network = args.includes('--network') ? args[args.indexOf('--network') + 1] : 'testnet';

const HORIZON_URL = network === 'mainnet' 
  ? 'https://horizon.stellar.org'
  : 'https://horizon-testnet.stellar.org';

const NETWORK_PASSPHRASE = network === 'mainnet'
  ? Networks.PUBLIC_NETWORK_PASSPHRASE
  : Networks.TESTNET_NETWORK_PASSPHRASE;

async function deployContracts() {
  try {
    console.log(`Deploying to ${network}...`);

    const server = new Server(HORIZON_URL);
    const sourceKeypair = Keypair.fromSecret(process.env.STELLAR_SECRET_KEY!);

    const sourceAccount = await server.loadAccount(sourceKeypair.publicKey());

    // Create trustline for USDC
    const transaction = new TransactionBuilder(sourceAccount, {
      fee: '100',
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(
        Operation.changeTrust({
          asset: new Asset('USDC', sourceKeypair.publicKey()),
        })
      )
      .setTimeout(30)
      .build();

    transaction.sign(sourceKeypair);
    const result = await server.submitTransaction(transaction);

    console.log('Deployment successful!');
    console.log('Transaction hash:', result.hash);
    console.log('Account:', sourceKeypair.publicKey());
  } catch (error) {
    console.error('Deployment failed:', error);
    process.exit(1);
  }
}

deployContracts();
