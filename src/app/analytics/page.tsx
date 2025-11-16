'use client';

import { useTradingStore } from '@/stores/trading-store';
import { formatPrice, formatSize } from '@/lib/arcium-utils';
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';

export default function AnalyticsPage() {
  const { poolStats, trades } = useTradingStore();

  const stats = [
    {
      label: 'Total Volume',
      value: `$${formatPrice(poolStats.totalVolume)}`,
      icon: DollarSign,
      change: '+12.5%',
      changeType: 'positive',
    },
    {
      label: 'Total Orders',
      value: poolStats.totalOrders.toLocaleString(),
      icon: BarChart3,
      change: '+8.2%',
      changeType: 'positive',
    },
    {
      label: 'Total Trades',
      value: poolStats.totalTrades.toLocaleString(),
      icon: TrendingUp,
      change: '+15.3%',
      changeType: 'positive',
    },
    {
      label: 'Average Trade Size',
      value: `${formatSize(poolStats.averageTradeSize)} SOL`,
      icon: Users,
      change: '-2.1%',
      changeType: 'negative',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="mt-2 text-muted-foreground">
          Pool statistics and trading metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-lg border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                <p
                  className={`mt-1 text-xs ${
                    stat.changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {stat.change} vs last week
                </p>
              </div>
              <div className="rounded-lg bg-primary/10 p-3">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg border bg-card p-6">
        <h2 className="mb-4 text-xl font-semibold">Recent Trading Activity</h2>
        <div className="space-y-2">
          {trades.length > 0 ? (
            trades.slice(0, 10).map((trade) => (
              <div
                key={trade.id}
                className="flex items-center justify-between rounded-lg bg-muted/30 p-4 transition-colors hover:bg-muted/50"
              >
                <div>
                  <p className="font-medium">{formatSize(trade.size)} SOL</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(trade.timestamp).toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatPrice(trade.price)} USDC</p>
                  <p className="text-xs text-muted-foreground">
                    Total: {formatPrice(trade.price * trade.size)} USDC
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              No trading activity yet
            </div>
          )}
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-8 rounded-lg border-l-4 border-primary bg-primary/5 p-6">
        <h3 className="mb-2 font-semibold">Privacy-First Analytics</h3>
        <p className="text-sm text-muted-foreground">
          All statistics shown are aggregated and anonymized. Individual trader information is never
          exposed, maintaining the privacy guarantees of the dark pool.
        </p>
      </div>
    </div>
  );
}
