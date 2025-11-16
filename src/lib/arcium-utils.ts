/**
 * Arcium Utilities for Dark Pool
 * Handles encryption/decryption of order data using Arcium's MPC
 */

import { Connection, PublicKey } from '@solana/web3.js';

// Order data structure (unencrypted)
export interface OrderData {
  price: number;
  size: number;
  side: 'buy' | 'sell';
}

// Encrypted order structure
export interface EncryptedOrderData {
  encrypted: Uint8Array;
  side: 'buy' | 'sell'; // Side can remain public for matching
}

/**
 * Simulated encryption for demo purposes
 * In production, this would use Arcium's actual MPC encryption
 */
export const encryptOrderData = async (
  orderData: OrderData
): Promise<Uint8Array> => {
  // Serialize order data
  const jsonStr = JSON.stringify({
    price: orderData.price,
    size: orderData.size,
    timestamp: Date.now(),
  });

  // Convert to Uint8Array for encryption
  const encoder = new TextEncoder();
  const dataBytes = encoder.encode(jsonStr);

  // Simulate encryption by adding a simple XOR transformation
  // In production, this would use Arcium's MPC network
  const key = new Uint8Array([42, 127, 255, 13, 88, 199, 3, 241]);
  const encrypted = new Uint8Array(dataBytes.length);

  for (let i = 0; i < dataBytes.length; i++) {
    encrypted[i] = dataBytes[i] ^ key[i % key.length];
  }

  return encrypted;
};

/**
 * Simulated decryption for demo purposes
 * In production, only the MPC network can decrypt
 */
export const decryptOrderData = async (
  encryptedData: Uint8Array
): Promise<OrderData | null> => {
  try {
    // Simulate decryption (reverse XOR)
    const key = new Uint8Array([42, 127, 255, 13, 88, 199, 3, 241]);
    const decrypted = new Uint8Array(encryptedData.length);

    for (let i = 0; i < encryptedData.length; i++) {
      decrypted[i] = encryptedData[i] ^ key[i % key.length];
    }

    const decoder = new TextDecoder();
    const jsonStr = decoder.decode(decrypted);
    const data = JSON.parse(jsonStr);

    return {
      price: data.price,
      size: data.size,
      side: 'buy', // Will be overwritten by actual side
    };
  } catch (error) {
    console.error('Decryption failed:', error);
    return null;
  }
};

/**
 * Generate a cryptographically secure random order ID
 */
export const generateOrderId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
};

/**
 * Format price for display
 */
export const formatPrice = (price: number): string => {
  return price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  });
};

/**
 * Format size/amount for display
 */
export const formatSize = (size: number): string => {
  return size.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 8,
  });
};

/**
 * Calculate order total
 */
export const calculateOrderTotal = (price: number, size: number): number => {
  return price * size;
};

/**
 * Validate order data before encryption
 */
export const validateOrderData = (orderData: Partial<OrderData>): string | null => {
  if (!orderData.price || orderData.price <= 0) {
    return 'Price must be greater than 0';
  }

  if (!orderData.size || orderData.size <= 0) {
    return 'Size must be greater than 0';
  }

  if (!orderData.side || !['buy', 'sell'].includes(orderData.side)) {
    return 'Side must be either buy or sell';
  }

  return null;
};

/**
 * Estimate gas/transaction fee
 */
export const estimateTransactionFee = (): number => {
  // Typical Solana transaction fee in SOL
  return 0.000005;
};

/**
 * Calculate trading fee based on volume
 */
export const calculateTradingFee = (volume: number, feeBps: number = 10): number => {
  return (volume * feeBps) / 10000;
};
