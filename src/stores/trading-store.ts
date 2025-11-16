import { create } from 'zustand';

export interface Order {
  id: string;
  orderId: number;
  trader: string;
  side: 'buy' | 'sell';
  price: number;
  size: number;
  status: 'pending' | 'matched' | 'settled' | 'cancelled';
  timestamp: number;
  encryptedData?: Uint8Array;
}

export interface Trade {
  id: string;
  buyOrderId: number;
  sellOrderId: number;
  price: number;
  size: number;
  timestamp: number;
  buyer: string;
  seller: string;
}

export interface Balance {
  sol: number;
  usdc: number;
  solLocked: number;
  usdcLocked: number;
}

export interface PoolStats {
  totalVolume: number;
  totalOrders: number;
  totalTrades: number;
  averageTradeSize: number;
  volume24h: number;
  trades24h: number;
}

interface TradingStore {
  // Orders
  orders: Order[];
  myOrders: Order[];
  addOrder: (order: Order) => void;
  updateOrder: (orderId: string, updates: Partial<Order>) => void;
  cancelOrder: (orderId: string) => void;
  setOrders: (orders: Order[]) => void;

  // Trades
  trades: Trade[];
  addTrade: (trade: Trade) => void;
  setTrades: (trades: Trade[]) => void;

  // Balances
  balance: Balance;
  updateBalance: (balance: Partial<Balance>) => void;

  // Pool Stats
  poolStats: PoolStats;
  updatePoolStats: (stats: Partial<PoolStats>) => void;

  // UI State
  selectedSide: 'buy' | 'sell';
  setSelectedSide: (side: 'buy' | 'sell') => void;

  orderType: 'market' | 'limit';
  setOrderType: (type: 'market' | 'limit') => void;

  slippage: number;
  setSlippage: (slippage: number) => void;

  // Loading states
  isSubmitting: boolean;
  setIsSubmitting: (isSubmitting: boolean) => void;

  isDepositing: boolean;
  setIsDepositing: (isDepositing: boolean) => void;

  // Selected trading pair
  baseMint: string;
  quoteMint: string;
  setTradingPair: (baseMint: string, quoteMint: string) => void;

  // Reset
  reset: () => void;
}

const initialState = {
  orders: [],
  myOrders: [],
  trades: [],
  balance: {
    sol: 0,
    usdc: 0,
    solLocked: 0,
    usdcLocked: 0,
  },
  poolStats: {
    totalVolume: 0,
    totalOrders: 0,
    totalTrades: 0,
    averageTradeSize: 0,
    volume24h: 0,
    trades24h: 0,
  },
  selectedSide: 'buy' as const,
  orderType: 'limit' as const,
  slippage: 50, // 0.5%
  isSubmitting: false,
  isDepositing: false,
  baseMint: 'SOL',
  quoteMint: 'USDC',
};

export const useTradingStore = create<TradingStore>((set) => ({
  ...initialState,

  // Order methods
  addOrder: (order) =>
    set((state) => ({
      orders: [order, ...state.orders],
      myOrders: [order, ...state.myOrders],
    })),

  updateOrder: (orderId, updates) =>
    set((state) => ({
      orders: state.orders.map((o) => (o.id === orderId ? { ...o, ...updates } : o)),
      myOrders: state.myOrders.map((o) => (o.id === orderId ? { ...o, ...updates } : o)),
    })),

  cancelOrder: (orderId) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, status: 'cancelled' as const } : o
      ),
      myOrders: state.myOrders.map((o) =>
        o.id === orderId ? { ...o, status: 'cancelled' as const } : o
      ),
    })),

  setOrders: (orders) => set({ orders }),

  // Trade methods
  addTrade: (trade) =>
    set((state) => ({
      trades: [trade, ...state.trades],
    })),

  setTrades: (trades) => set({ trades }),

  // Balance methods
  updateBalance: (balance) =>
    set((state) => ({
      balance: { ...state.balance, ...balance },
    })),

  // Pool stats methods
  updatePoolStats: (stats) =>
    set((state) => ({
      poolStats: { ...state.poolStats, ...stats },
    })),

  // UI state methods
  setSelectedSide: (side) => set({ selectedSide: side }),

  setOrderType: (type) => set({ orderType: type }),

  setSlippage: (slippage) => set({ slippage }),

  setIsSubmitting: (isSubmitting) => set({ isSubmitting }),

  setIsDepositing: (isDepositing) => set({ isDepositing }),

  setTradingPair: (baseMint, quoteMint) => set({ baseMint, quoteMint }),

  // Reset method
  reset: () => set(initialState),
}));
