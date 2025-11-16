'use client';

import { useState } from 'react';
import { useTradingStore } from '@/stores/trading-store';
import { formatPrice, formatSize } from '@/lib/arcium-utils';
import { format } from 'date-fns';
import { useWalletUiAccount } from '@wallet-ui/react';

type TabType = 'all' | 'my-orders';

export function TradeHistory() {
  const account = useWalletUiAccount();
  const { trades, myOrders, cancelOrder } = useTradingStore();
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const handleCancelOrder = async (orderId: string) => {
    // In production, this would call the Solana program
    cancelOrder(orderId);
  };

  return (
    <div className="rounded-lg border bg-card">
      {/* Tabs */}
      <div className="border-b">
        <div className="flex gap-4 p-4">
          <button
            onClick={() => setActiveTab('all')}
            className={`pb-2 text-sm font-medium transition-colors ${
              activeTab === 'all'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Recent Trades
          </button>
          <button
            onClick={() => setActiveTab('my-orders')}
            className={`pb-2 text-sm font-medium transition-colors ${
              activeTab === 'my-orders'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            My Orders
            {myOrders.length > 0 && (
              <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                {myOrders.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="p-4">
        {/* All Trades Tab */}
        {activeTab === 'all' && (
          <div className="space-y-2">
            {/* Header */}
            <div className="grid grid-cols-4 gap-2 text-xs font-medium text-muted-foreground">
              <div>Time</div>
              <div className="text-right">Price (USDC)</div>
              <div className="text-right">Size (SOL)</div>
              <div className="text-right">Total (USDC)</div>
            </div>

            {/* Trades List */}
            {trades.length > 0 ? (
              <div className="max-h-[400px] space-y-1 overflow-y-auto">
                {trades.map((trade) => (
                  <div
                    key={trade.id}
                    className="grid grid-cols-4 gap-2 rounded-lg bg-muted/30 p-2 text-sm transition-colors hover:bg-muted/50"
                  >
                    <div className="text-muted-foreground">
                      {format(new Date(trade.timestamp), 'HH:mm:ss')}
                    </div>
                    <div className="text-right font-medium">
                      {formatPrice(trade.price)}
                    </div>
                    <div className="text-right">{formatSize(trade.size)}</div>
                    <div className="text-right">
                      {formatPrice(trade.price * trade.size)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <div className="text-4xl">📈</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  No trades yet
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Trades will appear here once orders are matched
                </p>
              </div>
            )}
          </div>
        )}

        {/* My Orders Tab */}
        {activeTab === 'my-orders' && (
          <div className="space-y-2">
            {/* Header */}
            <div className="grid grid-cols-6 gap-2 text-xs font-medium text-muted-foreground">
              <div>Time</div>
              <div>Side</div>
              <div className="text-right">Price</div>
              <div className="text-right">Size</div>
              <div>Status</div>
              <div className="text-right">Action</div>
            </div>

            {/* Orders List */}
            {myOrders.length > 0 ? (
              <div className="max-h-[400px] space-y-1 overflow-y-auto">
                {myOrders.map((order) => (
                  <div
                    key={order.id}
                    className="grid grid-cols-6 gap-2 rounded-lg bg-muted/30 p-2 text-sm transition-colors hover:bg-muted/50"
                  >
                    <div className="text-muted-foreground">
                      {format(new Date(order.timestamp), 'HH:mm:ss')}
                    </div>
                    <div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          order.side === 'buy'
                            ? 'bg-green-500/10 text-green-500'
                            : 'bg-red-500/10 text-red-500'
                        }`}
                      >
                        {order.side.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-right font-medium">
                      {formatPrice(order.price)}
                    </div>
                    <div className="text-right">{formatSize(order.size)}</div>
                    <div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          order.status === 'pending'
                            ? 'bg-yellow-500/10 text-yellow-500'
                            : order.status === 'settled'
                            ? 'bg-green-500/10 text-green-500'
                            : order.status === 'matched'
                            ? 'bg-blue-500/10 text-blue-500'
                            : 'bg-gray-500/10 text-gray-500'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <div className="text-right">
                      {order.status === 'pending' && (
                        <button
                          onClick={() => handleCancelOrder(order.id)}
                          className="text-xs text-red-500 hover:underline"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <div className="text-4xl">📋</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  You haven't placed any orders yet
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Submit your first order to start trading
                </p>
              </div>
            )}
          </div>
        )}

        {/* Privacy Notice */}
        <div className="mt-4 rounded-lg border-l-4 border-primary bg-primary/5 p-3 text-xs">
          <p className="font-semibold text-primary">🔒 Privacy First</p>
          <p className="mt-1 text-muted-foreground">
            Only you can see your order details. Other traders only see aggregated
            liquidity, protecting you from MEV and front-running attacks.
          </p>
        </div>
      </div>
    </div>
  );
}
