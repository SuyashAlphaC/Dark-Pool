'use client';

import Link from 'next/link';
import { Shield, Eye, Lock, TrendingUp, Users, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="container mx-auto space-y-20 px-4 py-12">
      {/* Hero Section */}
      <section className="text-center">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-primary/10 p-6">
              <Shield className="h-16 w-16 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Trade with <span className="text-primary">Complete Privacy</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
            The first privacy-preserving DEX on Solana using Arcium's Multi-Party Computation.
            Protect yourself from MEV, front-running, and predatory trading strategies.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/trade"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Start Trading
            </Link>
            <Link
              href="/analytics"
              className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-8 py-4 text-lg font-semibold transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              View Analytics
            </Link>
          </div>
        </div>
      </section>

      {/* Problem Section - MEV Demonstration */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold md:text-4xl">The Problem: MEV & Front-Running</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Traditional DEXs expose your orders, making you vulnerable to exploitation
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Traditional DEX */}
          <div className="rounded-lg border-2 border-red-500/20 bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <Eye className="h-6 w-6 text-red-500" />
              <h3 className="text-xl font-semibold text-red-500">Traditional DEX</h3>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg bg-red-500/10 p-4">
                <div className="mb-2 text-sm font-medium">Your Order (Visible)</div>
                <div className="space-y-1 text-sm">
                  <div>Buy 100 SOL @ $150</div>
                  <div className="text-xs text-muted-foreground">
                    Total: $15,000
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-red-500/20 p-4">
                <div className="mb-2 text-sm font-medium text-red-500">
                  MEV Bot Detected!
                </div>
                <div className="space-y-1 text-sm">
                  <div>1. Bot buys 100 SOL @ $150</div>
                  <div>2. Your order executes @ $152 (slippage)</div>
                  <div>3. Bot sells @ $152</div>
                  <div className="mt-2 text-xs font-semibold text-red-500">
                    You lost: $200 to front-running
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dark Pool */}
          <div className="rounded-lg border-2 border-green-500/20 bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <Lock className="h-6 w-6 text-green-500" />
              <h3 className="text-xl font-semibold text-green-500">Dark Pool</h3>
            </div>
            <div className="space-y-4">
              <div className="rounded-lg bg-green-500/10 p-4">
                <div className="mb-2 text-sm font-medium">Your Order (Encrypted)</div>
                <div className="space-y-1 font-mono text-xs text-muted-foreground">
                  <div>0x4f2a3b8c...</div>
                  <div>0x9e1d6a4f...</div>
                  <div className="mt-2 text-xs text-green-500">
                    Encrypted via Arcium MPC
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-green-500/20 p-4">
                <div className="mb-2 text-sm font-medium text-green-500">
                  Protected Execution
                </div>
                <div className="space-y-1 text-sm">
                  <div>1. Order encrypted in mempool</div>
                  <div>2. Matched privately via MPC</div>
                  <div>3. Settled at fair price</div>
                  <div className="mt-2 text-xs font-semibold text-green-500">
                    You saved: $200 from MEV protection
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Why Dark Pool?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Advanced privacy features powered by Arcium's MPC network
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Encrypted Orders</h3>
            <p className="text-muted-foreground">
              Your order details are encrypted using Arcium's Multi-Party Computation. Price and
              size remain hidden until settlement.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">MEV Protection</h3>
            <p className="text-muted-foreground">
              No front-running, sandwich attacks, or order sniping. Your trades execute at fair
              prices without MEV exploitation.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Fast Settlement</h3>
            <p className="text-muted-foreground">
              Orders are matched every 10 seconds via MPC network, then settled atomically on Solana
              for instant execution.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Better Prices</h3>
            <p className="text-muted-foreground">
              Privacy protection leads to tighter spreads and better execution prices. Save on
              slippage and fees.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Institutional Grade</h3>
            <p className="text-muted-foreground">
              Professional traders have used dark pools for decades. Now available for everyone on
              Solana.
            </p>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Eye className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-2 text-xl font-semibold">Transparency Where It Matters</h3>
            <p className="text-muted-foreground">
              While individual orders are private, aggregated liquidity and trade history remain
              visible for market transparency.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold md:text-4xl">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Privacy-preserving trading in three simple steps
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
              1
            </div>
            <h3 className="mb-2 text-xl font-semibold">Submit Encrypted Order</h3>
            <p className="text-muted-foreground">
              Your order is encrypted locally before submission. Price and size are hidden from
              everyone except the MPC network.
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
              2
            </div>
            <h3 className="mb-2 text-xl font-semibold">Private Matching</h3>
            <p className="text-muted-foreground">
              Arcium's MPC network matches orders using confidential computation. Matching happens
              without revealing individual order details.
            </p>
          </div>

          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
              3
            </div>
            <h3 className="mb-2 text-xl font-semibold">Atomic Settlement</h3>
            <p className="text-muted-foreground">
              Matched orders settle atomically on Solana. Tokens are transferred instantly with
              guaranteed execution.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 p-12 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">Ready to Trade Privately?</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Join the future of privacy-preserving DeFi on Solana
        </p>
        <div className="mt-8">
          <Link
            href="/trade"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Launch App
          </Link>
        </div>
        <div className="mt-8 text-sm text-muted-foreground">
          Built with Arcium MPC • Powered by Solana • Completely Open Source
        </div>
      </section>
    </div>
  );
}
