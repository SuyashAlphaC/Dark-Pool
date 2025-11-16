'use client';

import { useMemo } from 'react';
import { useTradingStore } from '@/stores/trading-store';
import { formatPrice, formatSize } from '@/lib/arcium-utils';
import { ORDER_BOOK_DEPTH } from '@/lib/constants';

interface OrderBookLevel {
  price: number;
  size: number;
  total: number;
  count: number;
}

export function OrderBook() {
  const { orders } = useTradingStore();

  // Aggregate orders by price level (anonymized)
  const { bids, asks, midPrice } = useMemo(() => {
    const pendingOrders = orders.filter((o) => o.status === 'pending');
    const buyOrders = pendingOrders.filter((o) => o.side === 'buy');
    const sellOrders = pendingOrders.filter((o) => o.side === 'sell');

    // Group by price level (rounded to 2 decimals for privacy)
    const groupOrders = (orders: typeof buyOrders): OrderBookLevel[] => {
      const grouped = new Map<number, OrderBookLevel>();

      orders.forEach((order) => {
        const roundedPrice = Math.round(order.price * 100) / 100;
        const existing = grouped.get(roundedPrice);

        if (existing) {
          existing.size += order.size;
          existing.count += 1;
        } else {
          grouped.set(roundedPrice, {
            price: roundedPrice,
            size: order.size,
            total: 0,
            count: 1,
          });
        }
      });

      return Array.from(grouped.values());
    };

    const bidLevels = groupOrders(buyOrders)
      .sort((a, b) => b.price - a.price)
      .slice(0, ORDER_BOOK_DEPTH);

    const askLevels = groupOrders(sellOrders)
      .sort((a, b) => a.price - b.price)
      .slice(0, ORDER_BOOK_DEPTH);

    // Calculate cumulative totals
    let bidTotal = 0;
    bidLevels.forEach((level) => {
      bidTotal += level.size;
      level.total = bidTotal;
    });

    let askTotal = 0;
    askLevels.forEach((level) => {
      askTotal += level.size;
      level.total = askTotal;
    });

    // Calculate mid price
    const bestBid = bidLevels[0]?.price || 0;
    const bestAsk = askLevels[0]?.price || 0;
    const mid = bestBid && bestAsk ? (bestBid + bestAsk) / 2 : 0;

    return {
      bids: bidLevels,
      asks: askLevels,
      midPrice: mid,
    };
  }, [orders]);

  const maxTotal = Math.max(
    ...bids.map((b) => b.total),
    ...asks.map((a) => a.total),
    1
  );

  return (
    <div className="rounded-lg border bg-card">
      <div className="border-b p-4">
        <h3 className="font-semibold">Liquidity (Anonymized)</h3>
        <p className="text-xs text-muted-foreground">
          Aggregated order sizes without revealing individual orders
        </p>
      </div>

      <div className="p-4">
        {/* Header */}
        <div className="mb-2 grid grid-cols-3 gap-2 text-xs font-medium text-muted-foreground">
          <div className="text-left">Price (USDC)</div>
          <div className="text-right">Size (SOL)</div>
          <div className="text-right">Total</div>
        </div>

        {/* Asks (Sell Orders) */}
        <div className="space-y-1">
          {asks.reverse().map((level, i) => (
            <div
              key={`ask-${i}`}
              className="relative grid grid-cols-3 gap-2 text-sm"
            >
              <div
                className="absolute inset-y-0 right-0 bg-red-500/10"
                style={{ width: `${(level.total / maxTotal) * 100}%` }}
              />
              <div className="relative z-10 text-left text-red-500">
                {formatPrice(level.price)}
              </div>
              <div className="relative z-10 text-right">
                {formatSize(level.size)}
              </div>
              <div className="relative z-10 text-right text-muted-foreground">
                {formatSize(level.total)}
              </div>
            </div>
          ))}
        </div>

        {/* Mid Price */}
        {midPrice > 0 && (
          <div className="my-3 rounded-lg bg-muted/50 p-3 text-center">
            <div className="text-xs text-muted-foreground">Mid Price</div>
            <div className="text-lg font-semibold">{formatPrice(midPrice)}</div>
            <div className="text-xs text-muted-foreground">USDC</div>
          </div>
        )}

        {/* Bids (Buy Orders) */}
        <div className="space-y-1">
          {bids.map((level, i) => (
            <div
              key={`bid-${i}`}
              className="relative grid grid-cols-3 gap-2 text-sm"
            >
              <div
                className="absolute inset-y-0 right-0 bg-green-500/10"
                style={{ width: `${(level.total / maxTotal) * 100}%` }}
              />
              <div className="relative z-10 text-left text-green-500">
                {formatPrice(level.price)}
              </div>
              <div className="relative z-10 text-right">
                {formatSize(level.size)}
              </div>
              <div className="relative z-10 text-right text-muted-foreground">
                {formatSize(level.total)}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {bids.length === 0 && asks.length === 0 && (
          <div className="py-12 text-center">
            <div className="text-4xl">📊</div>
            <p className="mt-2 text-sm text-muted-foreground">
              No orders in the book yet
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Submit your first order to get started
            </p>
          </div>
        )}

        {/* Privacy Notice */}
        <div className="mt-4 rounded-lg border-l-4 border-primary bg-primary/5 p-3 text-xs">
          <p className="font-semibold text-primary">🔐 Privacy Features</p>
          <p className="mt-1 text-muted-foreground">
            Individual orders are encrypted. Only aggregated liquidity levels are visible,
            protecting traders from front-running and predatory strategies.
          </p>
        </div>
      </div>
    </div>
  );
}
