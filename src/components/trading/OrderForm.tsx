'use client';

import { useState } from 'react';
import { useWalletUiAccount } from '@wallet-ui/react';
import { useTradingStore } from '@/stores/trading-store';
import {
  encryptOrderData,
  validateOrderData,
  calculateOrderTotal,
  formatPrice,
  formatSize,
  generateOrderId,
} from '@/lib/arcium-utils';
import { toast } from 'sonner';

export function OrderForm() {
  const account = useWalletUiAccount();
  const publicKey = account?.account?.publicKey || null;
  const {
    selectedSide,
    setSelectedSide,
    orderType,
    setOrderType,
    slippage,
    setSlippage,
    balance,
    addOrder,
    isSubmitting,
    setIsSubmitting,
  } = useTradingStore();

  const [price, setPrice] = useState('');
  const [size, setSize] = useState('');

  const handleSideToggle = (side: 'buy' | 'sell') => {
    setSelectedSide(side);
  };

  const handleOrderTypeToggle = (type: 'market' | 'limit') => {
    setOrderType(type);
  };

  const handleMaxSize = () => {
    if (selectedSide === 'buy' && price) {
      // Max USDC available / price
      const maxSize = balance.usdc / parseFloat(price);
      setSize(maxSize.toFixed(8));
    } else if (selectedSide === 'sell') {
      // Max SOL available
      setSize(balance.sol.toFixed(8));
    }
  };

  const handleSubmitOrder = async () => {
    if (!publicKey) {
      toast.error('Please connect your wallet');
      return;
    }

    const orderData = {
      price: orderType === 'market' ? 0 : parseFloat(price),
      size: parseFloat(size),
      side: selectedSide,
    };

    const validationError = validateOrderData(orderData);
    if (validationError) {
      toast.error(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      // Encrypt order data
      const encryptedData = await encryptOrderData(orderData);

      // In production, this would call the Solana program
      // For now, we'll simulate the order submission
      const order = {
        id: generateOrderId(),
        orderId: Date.now(),
        trader: publicKey.toString(),
        side: selectedSide,
        price: orderData.price,
        size: orderData.size,
        status: 'pending' as const,
        timestamp: Date.now(),
        encryptedData,
      };

      addOrder(order);

      toast.success(`${selectedSide.toUpperCase()} order submitted successfully`);

      // Reset form
      setPrice('');
      setSize('');
    } catch (error) {
      console.error('Error submitting order:', error);
      toast.error('Failed to submit order');
    } finally {
      setIsSubmitting(false);
    }
  };

  const total = price && size ? calculateOrderTotal(parseFloat(price), parseFloat(size)) : 0;
  const availableBalance = selectedSide === 'buy' ? balance.usdc : balance.sol;

  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="space-y-4">
        {/* Side Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => handleSideToggle('buy')}
            className={`flex-1 rounded-lg py-3 font-semibold transition-colors ${
              selectedSide === 'buy'
                ? 'bg-green-600 text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => handleSideToggle('sell')}
            className={`flex-1 rounded-lg py-3 font-semibold transition-colors ${
              selectedSide === 'sell'
                ? 'bg-red-600 text-white'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Sell
          </button>
        </div>

        {/* Order Type Toggle */}
        <div className="flex gap-2 text-sm">
          <button
            onClick={() => handleOrderTypeToggle('limit')}
            className={`flex-1 rounded px-4 py-2 transition-colors ${
              orderType === 'limit'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Limit
          </button>
          <button
            onClick={() => handleOrderTypeToggle('market')}
            className={`flex-1 rounded px-4 py-2 transition-colors ${
              orderType === 'market'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            Market
          </button>
        </div>

        {/* Price Input (for limit orders) */}
        {orderType === 'limit' && (
          <div>
            <label className="mb-2 block text-sm font-medium">Price (USDC)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-lg border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        )}

        {/* Size Input */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium">Size (SOL)</label>
            <button
              onClick={handleMaxSize}
              className="text-xs text-primary hover:underline"
            >
              Max
            </button>
          </div>
          <input
            type="number"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            placeholder="0.00"
            className="w-full rounded-lg border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Slippage (for market orders) */}
        {orderType === 'market' && (
          <div>
            <label className="mb-2 block text-sm font-medium">Slippage Tolerance</label>
            <div className="flex gap-2">
              {[10, 50, 100, 500].map((bps) => (
                <button
                  key={bps}
                  onClick={() => setSlippage(bps)}
                  className={`flex-1 rounded px-3 py-2 text-sm transition-colors ${
                    slippage === bps
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {(bps / 100).toFixed(1)}%
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Order Summary */}
        <div className="space-y-2 rounded-lg bg-muted/50 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Available</span>
            <span className="font-medium">
              {formatSize(availableBalance)}{' '}
              {selectedSide === 'buy' ? 'USDC' : 'SOL'}
            </span>
          </div>
          {orderType === 'limit' && total > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total</span>
              <span className="font-medium">{formatPrice(total)} USDC</span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmitOrder}
          disabled={isSubmitting || !publicKey || !size || (orderType === 'limit' && !price)}
          className={`w-full rounded-lg py-3 font-semibold text-white transition-colors ${
            selectedSide === 'buy'
              ? 'bg-green-600 hover:bg-green-700 disabled:bg-green-600/50'
              : 'bg-red-600 hover:bg-red-700 disabled:bg-red-600/50'
          } disabled:cursor-not-allowed`}
        >
          {isSubmitting
            ? 'Submitting...'
            : publicKey
            ? `${selectedSide === 'buy' ? 'Buy' : 'Sell'} SOL`
            : 'Connect Wallet'}
        </button>

        {/* Privacy Notice */}
        <div className="rounded-lg border-l-4 border-primary bg-primary/5 p-3 text-xs">
          <p className="font-semibold text-primary">🔒 Privacy Protected</p>
          <p className="mt-1 text-muted-foreground">
            Your order details are encrypted using Arcium's MPC network. Price and size remain
            hidden from other traders and MEV bots.
          </p>
        </div>
      </div>
    </div>
  );
}
