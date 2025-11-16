use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Transfer};

declare_id!("spZ64ain22efN2yA6zmMfw2G678LnB6Nxd8TnyBQ3JT");

#[program]
pub mod darkpoolarcium {
    use super::*;

    /// Initialize a new dark pool for a trading pair
    pub fn initialize_pool(
        ctx: Context<InitializePool>,
        fee_bps: u16,
    ) -> Result<()> {
        let pool = &mut ctx.accounts.pool;
        pool.authority = ctx.accounts.authority.key();
        pool.base_mint = ctx.accounts.base_mint.key();
        pool.quote_mint = ctx.accounts.quote_mint.key();
        pool.base_vault = ctx.accounts.base_vault.key();
        pool.quote_vault = ctx.accounts.quote_vault.key();
        pool.fee_bps = fee_bps;
        pool.total_volume = 0;
        pool.total_orders = 0;
        pool.bump = ctx.bumps.pool;

        msg!("Dark pool initialized for {}/{}", pool.base_mint, pool.quote_mint);
        Ok(())
    }

    /// Submit an encrypted order to the dark pool
    pub fn submit_encrypted_order(
        ctx: Context<SubmitEncryptedOrder>,
        encrypted_data: Vec<u8>,
        side: OrderSide,
    ) -> Result<()> {
        let pool = &mut ctx.accounts.pool;
        let order = &mut ctx.accounts.order;
        let trader_account = &mut ctx.accounts.trader_account;

        order.order_id = pool.total_orders;
        order.trader = ctx.accounts.trader.key();
        order.encrypted_data = encrypted_data;
        order.timestamp = Clock::get()?.unix_timestamp;
        order.status = OrderStatus::Pending;
        order.side = side;
        order.bump = ctx.bumps.order;

        pool.total_orders += 1;

        msg!(
            "Encrypted order {} submitted by {}",
            order.order_id,
            order.trader
        );

        Ok(())
    }

    /// Deposit funds into the dark pool
    pub fn deposit_funds(
        ctx: Context<DepositFunds>,
        amount: u64,
        is_base: bool,
    ) -> Result<()> {
        let trader_account = &mut ctx.accounts.trader_account;

        // Transfer tokens from trader to vault
        let cpi_accounts = Transfer {
            from: ctx.accounts.trader_token_account.to_account_info(),
            to: ctx.accounts.vault.to_account_info(),
            authority: ctx.accounts.trader.to_account_info(),
        };
        let cpi_program = ctx.accounts.token_program.to_account_info();
        let cpi_ctx = CpiContext::new(cpi_program, cpi_accounts);
        token::transfer(cpi_ctx, amount)?;

        // Update trader balances
        if is_base {
            trader_account.base_deposited += amount;
        } else {
            trader_account.quote_deposited += amount;
        }

        msg!("Deposited {} tokens", amount);
        Ok(())
    }

    /// Settle matched orders (called after MPC matching)
    pub fn settle_matched_orders(
        ctx: Context<SettleMatchedOrders>,
        order_id_1: u64,
        order_id_2: u64,
        price: u64,
        size: u64,
    ) -> Result<()> {
        let pool = &mut ctx.accounts.pool;

        // Update order statuses
        let order1 = &mut ctx.accounts.order1;
        let order2 = &mut ctx.accounts.order2;

        require!(
            order1.status == OrderStatus::Pending,
            ErrorCode::OrderNotPending
        );
        require!(
            order2.status == OrderStatus::Pending,
            ErrorCode::OrderNotPending
        );

        order1.status = OrderStatus::Settled;
        order2.status = OrderStatus::Settled;

        // Calculate fee
        let volume = price.checked_mul(size).ok_or(ErrorCode::MathOverflow)?;
        let fee = volume
            .checked_mul(pool.fee_bps as u64)
            .ok_or(ErrorCode::MathOverflow)?
            .checked_div(10000)
            .ok_or(ErrorCode::MathOverflow)?;

        pool.total_volume += volume;

        msg!(
            "Orders {} and {} settled at price {} for size {}",
            order_id_1,
            order_id_2,
            price,
            size
        );

        Ok(())
    }

    /// Cancel a pending order
    pub fn cancel_order(ctx: Context<CancelOrder>) -> Result<()> {
        let order = &mut ctx.accounts.order;

        require!(
            order.status == OrderStatus::Pending,
            ErrorCode::OrderNotPending
        );
        require!(
            order.trader == ctx.accounts.trader.key(),
            ErrorCode::UnauthorizedCancellation
        );

        order.status = OrderStatus::Cancelled;

        msg!("Order {} cancelled", order.order_id);
        Ok(())
    }

    /// Withdraw funds from the dark pool
    pub fn withdraw_funds(
        ctx: Context<WithdrawFunds>,
        amount: u64,
        is_base: bool,
    ) -> Result<()> {
        let trader_account = &mut ctx.accounts.trader_account;
        let pool = &ctx.accounts.pool;

        // Check available balance
        if is_base {
            require!(
                trader_account.base_deposited >= trader_account.base_locked + amount,
                ErrorCode::InsufficientBalance
            );
            trader_account.base_deposited -= amount;
        } else {
            require!(
                trader_account.quote_deposited >= trader_account.quote_locked + amount,
                ErrorCode::InsufficientBalance
            );
            trader_account.quote_deposited -= amount;
        }

        // Transfer tokens from vault to trader
        let seeds = &[
            b"pool",
            pool.base_mint.as_ref(),
            pool.quote_mint.as_ref(),
            &[pool.bump],
        ];
        let signer = &[&seeds[..]];

        let cpi_accounts = Transfer {
            from: ctx.accounts.vault.to_account_info(),
            to: ctx.accounts.trader_token_account.to_account_info(),
            authority: pool.to_account_info(),
        };
        let cpi_program = ctx.accounts.token_program.to_account_info();
        let cpi_ctx = CpiContext::new_with_signer(cpi_program, cpi_accounts, signer);
        token::transfer(cpi_ctx, amount)?;

        msg!("Withdrawn {} tokens", amount);
        Ok(())
    }

    /// Initialize trader account
    pub fn initialize_trader_account(ctx: Context<InitializeTraderAccount>) -> Result<()> {
        let trader_account = &mut ctx.accounts.trader_account;
        trader_account.owner = ctx.accounts.trader.key();
        trader_account.base_deposited = 0;
        trader_account.quote_deposited = 0;
        trader_account.base_locked = 0;
        trader_account.quote_locked = 0;
        trader_account.bump = ctx.bumps.trader_account;

        msg!("Trader account initialized for {}", trader_account.owner);
        Ok(())
    }
}

// Account Structures
#[account]
pub struct DarkPool {
    pub authority: Pubkey,
    pub base_mint: Pubkey,
    pub quote_mint: Pubkey,
    pub base_vault: Pubkey,
    pub quote_vault: Pubkey,
    pub fee_bps: u16,
    pub total_volume: u64,
    pub total_orders: u64,
    pub bump: u8,
}

#[account]
pub struct EncryptedOrder {
    pub order_id: u64,
    pub trader: Pubkey,
    pub encrypted_data: Vec<u8>,
    pub timestamp: i64,
    pub status: OrderStatus,
    pub side: OrderSide,
    pub bump: u8,
}

#[account]
pub struct TraderAccount {
    pub owner: Pubkey,
    pub base_deposited: u64,
    pub quote_deposited: u64,
    pub base_locked: u64,
    pub quote_locked: u64,
    pub bump: u8,
}

// Enums
#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub enum OrderStatus {
    Pending,
    Matched,
    Settled,
    Cancelled,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq, Copy)]
pub enum OrderSide {
    Buy,
    Sell,
}

// Context Structures
#[derive(Accounts)]
pub struct InitializePool<'info> {
    #[account(
        init,
        payer = authority,
        space = 8 + std::mem::size_of::<DarkPool>(),
        seeds = [b"pool", base_mint.key().as_ref(), quote_mint.key().as_ref()],
        bump
    )]
    pub pool: Account<'info, DarkPool>,

    #[account(mut)]
    pub authority: Signer<'info>,

    /// CHECK: This is the base token mint
    pub base_mint: AccountInfo<'info>,

    /// CHECK: This is the quote token mint
    pub quote_mint: AccountInfo<'info>,

    /// CHECK: This is the base token vault
    #[account(mut)]
    pub base_vault: AccountInfo<'info>,

    /// CHECK: This is the quote token vault
    #[account(mut)]
    pub quote_vault: AccountInfo<'info>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(encrypted_data: Vec<u8>)]
pub struct SubmitEncryptedOrder<'info> {
    #[account(mut)]
    pub pool: Account<'info, DarkPool>,

    #[account(
        init,
        payer = trader,
        space = 8 + 8 + 32 + 4 + encrypted_data.len() + 8 + 1 + 1 + 1,
        seeds = [b"order", pool.key().as_ref(), pool.total_orders.to_le_bytes().as_ref()],
        bump
    )]
    pub order: Account<'info, EncryptedOrder>,

    #[account(mut)]
    pub trader_account: Account<'info, TraderAccount>,

    #[account(mut)]
    pub trader: Signer<'info>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct DepositFunds<'info> {
    #[account(mut)]
    pub pool: Account<'info, DarkPool>,

    #[account(mut)]
    pub trader_account: Account<'info, TraderAccount>,

    #[account(mut)]
    pub trader: Signer<'info>,

    /// CHECK: This is the trader's token account
    #[account(mut)]
    pub trader_token_account: AccountInfo<'info>,

    /// CHECK: This is the vault token account
    #[account(mut)]
    pub vault: AccountInfo<'info>,

    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct SettleMatchedOrders<'info> {
    #[account(mut)]
    pub pool: Account<'info, DarkPool>,

    #[account(mut)]
    pub order1: Account<'info, EncryptedOrder>,

    #[account(mut)]
    pub order2: Account<'info, EncryptedOrder>,

    pub authority: Signer<'info>,
}

#[derive(Accounts)]
pub struct CancelOrder<'info> {
    #[account(mut)]
    pub order: Account<'info, EncryptedOrder>,

    pub trader: Signer<'info>,
}

#[derive(Accounts)]
pub struct WithdrawFunds<'info> {
    pub pool: Account<'info, DarkPool>,

    #[account(mut)]
    pub trader_account: Account<'info, TraderAccount>,

    #[account(mut)]
    pub trader: Signer<'info>,

    /// CHECK: This is the trader's token account
    #[account(mut)]
    pub trader_token_account: AccountInfo<'info>,

    /// CHECK: This is the vault token account
    #[account(mut)]
    pub vault: AccountInfo<'info>,

    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct InitializeTraderAccount<'info> {
    #[account(
        init,
        payer = trader,
        space = 8 + std::mem::size_of::<TraderAccount>(),
        seeds = [b"trader", trader.key().as_ref()],
        bump
    )]
    pub trader_account: Account<'info, TraderAccount>,

    #[account(mut)]
    pub trader: Signer<'info>,

    pub system_program: Program<'info, System>,
}

// Error Codes
#[error_code]
pub enum ErrorCode {
    #[msg("Order is not in pending status")]
    OrderNotPending,
    #[msg("Unauthorized order cancellation")]
    UnauthorizedCancellation,
    #[msg("Insufficient balance")]
    InsufficientBalance,
    #[msg("Math overflow")]
    MathOverflow,
}
