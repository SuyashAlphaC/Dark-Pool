import { PublicKey } from '@solana/web3.js';

// Program ID - Update this after deployment
export const DARK_POOL_PROGRAM_ID = new PublicKey(
  'spZ64ain22efN2yA6zmMfw2G678LnB6Nxd8TnyBQ3JT'
);

// Token Mints (Devnet)
export const SOL_MINT = new PublicKey(
  'So11111111111111111111111111111111111111112'
);

export const USDC_MINT = new PublicKey(
  'Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr' // USDC devnet
);

// Pool Configuration
export const DEFAULT_FEE_BPS = 10; // 0.1% fee
export const MATCHING_INTERVAL_MS = 10000; // 10 seconds
export const ORDER_EXPIRY_MS = 86400000; // 24 hours

// Display Configuration
export const PRICE_DECIMALS = 6;
export const SIZE_DECIMALS = 8;
export const USDC_DECIMALS = 6;
export const SOL_DECIMALS = 9;

// Network Configuration
export const NETWORK = 'devnet';
export const RPC_ENDPOINT = 'https://api.devnet.solana.com';

// UI Constants
export const ORDER_BOOK_DEPTH = 10;
export const TRADE_HISTORY_LIMIT = 50;
export const REFRESH_INTERVAL_MS = 5000;

// Order Limits
export const MIN_ORDER_SIZE = 0.001;
export const MAX_ORDER_SIZE = 1000000;
export const MIN_ORDER_PRICE = 0.01;
export const MAX_ORDER_PRICE = 1000000;

// Slippage Options (in basis points)
export const SLIPPAGE_OPTIONS = [10, 50, 100, 500]; // 0.1%, 0.5%, 1%, 5%
export const DEFAULT_SLIPPAGE = 50; // 0.5%

// Demo Configuration
export const DEMO_MODE = true; // Set to false for production
export const SHOW_ENCRYPTED_DATA = false; // Show encrypted data in UI for demo

// Color Scheme
export const COLORS = {
  buy: '#10b981', // green
  sell: '#ef4444', // red
  pending: '#eab308', // yellow
  completed: '#3b82f6', // blue
  cancelled: '#6b7280', // gray
};
