# Dark Pool - Privacy-Preserving DEX on Solana

A decentralized dark pool trading platform built on Solana using Arcium's Multi-Party Computation (MPC) for complete transaction privacy. This project demonstrates how to build a DEX that protects traders from MEV, front-running, and other predatory trading strategies.

## Overview

Dark Pool is a privacy-first decentralized exchange that leverages Arcium's MPC network to encrypt order data before submission to the blockchain. Traditional DEXs expose all order information publicly, making traders vulnerable to front-running, sandwich attacks, and MEV extraction.

### Key Features

- ✅ **Encrypted Order Submission** - Orders encrypted via Arcium MPC
- ✅ **Anonymous Order Book** - Aggregated liquidity without individual order details
- ✅ **Fair Price Matching** - Price-time priority matching in MPC network
- ✅ **Atomic Settlement** - Guaranteed execution on Solana
- ✅ **MEV Protection** - Complete protection from front-running and sandwich attacks
- ✅ **Low Fees** - 0.1% trading fee (10 basis points)

### Tech Stack

- **Smart Contracts**: Rust + Anchor Framework 0.31
- **Frontend**: Next.js 15 + Tailwind CSS 4
- **Wallet**: [Gill](https://gill.site/) Solana SDK + [Wallet UI](https://registry.wallet-ui.dev)
- **Privacy**: Arcium Multi-Party Computation
- **State Management**: Zustand
- **Client Generation**: [Codama](https://github.com/codama-idl/codama)

## Getting Started

### Installation

#### Download the template

```shell
npx create-solana-dapp@latest -t gh:solana-foundation/templates/gill/dark-pool-arcium
```

#### Install Dependencies

```shell
npm install
```

## Apps

### anchor

This is a Solana program written in Rust using the Anchor framework.

#### Commands

You can use any normal anchor commands. Either move to the `anchor` directory and run the `anchor` command or prefix the
command with `npm run`, eg: `npm run anchor`.

#### Sync the program id:

Running this command will create a new keypair in the `anchor/target/deploy` directory and save the address to the
Anchor config file and update the `declare_id!` macro in the `./src/lib.rs` file of the program. This will also update
the constant in `anchor/src/basic-exports.ts` file.

```shell
npm run setup
```

#### Build the program:

```shell
npm run anchor-build
```

#### Start the test validator with the program deployed:

```shell
npm run anchor-localnet
```

#### Run the tests

```shell
npm run anchor-test
```

#### Deploy to Devnet

```shell
npm run anchor deploy --provider.cluster devnet
```

### web

This is a Next.js app with a complete trading interface for the dark pool.

#### Commands

Start the development server:

```shell
npm run dev
```

Build the app:

```shell
npm run build
```

## Smart Contract

### Program ID

- **Devnet**: `JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H`

### Key Instructions

- `initialize_pool` - Set up a new dark pool for a trading pair
- `submit_encrypted_order` - Submit an encrypted buy/sell order
- `settle_matched_orders` - Settle matched orders (called by authority)
- `cancel_order` - Cancel a pending order
- `deposit_funds` - Deposit tokens into the pool
- `withdraw_funds` - Withdraw available tokens

### Account Structure

```rust
pub struct DarkPool {
    pub authority: Pubkey,
    pub base_mint: Pubkey,    // SOL
    pub quote_mint: Pubkey,   // USDC
    pub base_vault: Pubkey,
    pub quote_vault: Pubkey,
    pub fee_bps: u16,
    pub total_volume: u64,
    pub total_orders: u64,
    pub bump: u8,
}

pub struct EncryptedOrder {
    pub order_id: u64,
    pub trader: Pubkey,
    pub encrypted_data: Vec<u8>,
    pub timestamp: i64,
    pub status: OrderStatus,
    pub side: OrderSide,
    pub bump: u8,
}
```

## Frontend

### Pages

- **/** - Landing page with MEV demonstration
- **/trade** - Main trading interface with order form, book, and history
- **/analytics** - Pool statistics and trading metrics
- **/account** - Wallet and account management

### Components

- **OrderForm** - Submit buy/sell orders with encryption
- **OrderBook** - View aggregated liquidity (anonymized)
- **TradeHistory** - Track your orders and recent trades

## Security Considerations

⚠️ **Educational Project**: This code is for demonstration purposes and has not been audited. Do not use in production without proper security review.

### Privacy Guarantees

- Order details encrypted using Arcium MPC
- Only aggregated liquidity visible in order book
- Individual traders remain anonymous
- MEV protection through encrypted mempool

## Hackathon Submission

Built for the **Solana Cypherpunk Hackathon** to demonstrate privacy-preserving trading on Solana.

### Innovation

First dark pool implementation on Solana using Arcium's MPC for order encryption, protecting traders from MEV and front-running attacks.

## License

MIT License - see LICENSE file for details.

## Disclaimer

This software is provided "as is" for educational purposes only. Use at your own risk.

---

**Built with 🔐 for the Solana Cypherpunk Hackathon**
