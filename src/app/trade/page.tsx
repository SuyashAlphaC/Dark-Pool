'use client';

import { OrderForm } from '@/components/trading/OrderForm';
import { OrderBook } from '@/components/trading/OrderBook';
import { TradeHistory } from '@/components/trading/TradeHistory';

export default function TradePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Trade SOL/USDC</h1>
        <p className="mt-2 text-muted-foreground">
          Privacy-preserving trading powered by Arcium MPC
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Order Form */}
        <div className="lg:col-span-1">
          <OrderForm />
        </div>

        {/* Middle Column - Order Book */}
        <div className="lg:col-span-1">
          <OrderBook />
        </div>

        {/* Right Column - Trade History */}
        <div className="lg:col-span-1">
          <TradeHistory />
        </div>
      </div>

      {/* Info Banner */}
      <div className="mt-8 rounded-lg border-l-4 border-primary bg-primary/5 p-6">
        <h3 className="mb-2 font-semibold">About Privacy Trading</h3>
        <p className="text-sm text-muted-foreground">
          All orders are encrypted using Arcium's Multi-Party Computation network. Your trade details
          remain private until settlement, protecting you from MEV bots and front-running attacks.
          Orders are matched every 10 seconds in a fair, privacy-preserving manner.
        </p>
      </div>
    </div>
  );
}
