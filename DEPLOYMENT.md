# Deployment Guide

This guide walks you through deploying the Dark Pool platform to Solana Devnet and hosting the frontend.

## Prerequisites

- Solana CLI installed and configured
- SOL in your deployer wallet (devnet or mainnet)
- Vercel account (for frontend hosting)
- Arcium account (for MPC network access)

## Step 1: Deploy Smart Contract to Devnet

### 1.1 Configure Solana CLI

```bash
# Set to devnet
solana config set --url devnet

# Check your configuration
solana config get

# Get your deployer address
solana address
```

### 1.2 Airdrop SOL (Devnet Only)

```bash
# Request 2 SOL for deployment
solana airdrop 2

# Check balance
solana balance
```

### 1.3 Build and Deploy Program

```bash
# Navigate to project root
cd dark-pool-arcium

# Build the Anchor program
npm run anchor-build

# Deploy to devnet
cd anchor && anchor deploy --provider.cluster devnet
```

### 1.4 Note the Program ID

After deployment, you'll see output like:

```
Program Id: JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H
```

**Important**: Save this program ID!

### 1.5 Update Program ID in Code

Update the program ID in these files:

1. **anchor/programs/darkpoolarcium/src/lib.rs**
   ```rust
   declare_id!("YOUR_NEW_PROGRAM_ID");
   ```

2. **src/lib/constants.ts**
   ```typescript
   export const DARK_POOL_PROGRAM_ID = new PublicKey('YOUR_NEW_PROGRAM_ID');
   ```

### 1.6 Rebuild and Generate Client

```bash
# Rebuild with new program ID
npm run anchor-build

# Generate TypeScript client
npm run codama:js
```

## Step 2: Initialize the Dark Pool

### 2.1 Create Initialization Script

Run the following to initialize the pool:

```bash
cd anchor
anchor run initialize-pool --provider.cluster devnet
```

Or use the provided script to initialize with SOL/USDC pair.

### 2.2 Verify Deployment

```bash
# Check program account
solana program show YOUR_PROGRAM_ID --url devnet
```

## Step 3: Deploy Frontend

### 3.1 Build Frontend

```bash
# Return to project root
cd ..

# Install dependencies (if not already done)
npm install

# Test build locally
npm run build
```

### 3.2 Deploy to Vercel

#### Option A: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Option B: Via GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. Click "Deploy"

### 3.3 Configure Environment Variables

If needed, add these to Vercel:

```
NEXT_PUBLIC_PROGRAM_ID=YOUR_PROGRAM_ID
NEXT_PUBLIC_RPC_ENDPOINT=https://api.devnet.solana.com
```

## Step 4: Testing

### 4.1 Test Smart Contract

```bash
# Run Anchor tests
npm run anchor-test
```

### 4.2 Test Frontend Locally

```bash
# Start dev server
npm run dev

# Open http://localhost:3000
```

### 4.3 Test on Devnet

1. Visit your deployed URL
2. Connect wallet (ensure it's on Devnet)
3. Request airdrop if needed
4. Submit a test order
5. Verify order appears in order book

## Step 5: Monitoring

### 5.1 Monitor Program

```bash
# View program logs
solana logs YOUR_PROGRAM_ID --url devnet
```

### 5.2 Monitor Frontend

- Check Vercel dashboard for deployment logs
- Monitor browser console for errors
- Track analytics in Vercel

## Mainnet Deployment (Future)

⚠️ **WARNING**: Do NOT deploy to mainnet without:

1. **Security Audit**: Professional audit of smart contracts
2. **Arcium Integration**: Production Arcium MPC setup
3. **Testing**: Extensive testing on devnet
4. **Insurance**: Consider smart contract insurance
5. **Legal Review**: Ensure compliance with regulations

### Mainnet Checklist

- [ ] Complete security audit
- [ ] Set up production Arcium MPC
- [ ] Test with real funds on devnet
- [ ] Get legal/compliance clearance
- [ ] Set up monitoring and alerting
- [ ] Prepare incident response plan
- [ ] Have sufficient SOL for deployment
- [ ] Update all program IDs to mainnet

## Troubleshooting

### Common Issues

#### "Program failed to complete"

- Ensure you have enough SOL in deployer wallet
- Check program size isn't too large
- Verify Solana CLI is configured correctly

#### "Account not found"

- Ensure program is deployed to correct network
- Verify program ID matches in all files
- Check wallet is on correct network (devnet vs mainnet)

#### Frontend not connecting

- Verify RPC endpoint is correct
- Check program ID in constants.ts
- Ensure wallet is on same network as deployment

### Getting Help

- Solana Discord: https://discord.gg/solana
- Arcium Discord: https://discord.gg/arcium
- GitHub Issues: Create an issue in the repository

## Monitoring & Maintenance

### Regular Tasks

1. **Monitor program accounts** for unexpected state
2. **Check transaction success rate**
3. **Monitor pool liquidity levels**
4. **Review error logs** regularly
5. **Update dependencies** when security patches released

### Performance Metrics

Track these KPIs:

- Total Volume (24h, 7d, All-time)
- Number of active traders
- Average trade size
- Transaction success rate
- Order matching latency
- MEV protection effectiveness

## Rollback Procedure

If issues arise:

1. **Stop accepting new orders** (pause program if needed)
2. **Allow existing orders to settle**
3. **Enable withdrawals** for all users
4. **Deploy fix** to new program
5. **Migrate liquidity** to new program
6. **Update frontend** to point to new program

---

**Important**: Always test thoroughly on devnet before any mainnet deployment!
