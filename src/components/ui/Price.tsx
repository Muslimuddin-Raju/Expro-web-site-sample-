import React from 'react';
import { useStore } from '../../store';

export const exchangeRates: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 150,
  AUD: 1.5,
  CAD: 1.35,
  BDT: 110.0,
  INR: 83.0
};

export const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  AUD: 'A$',
  CAD: 'C$',
  BDT: '৳',
  INR: '₹'
};

export function formatPriceWithCurrency(price: number, currency: string) {
  const rate = exchangeRates[currency] || 1;
  const converted = price * rate;
  
  if (currency === 'JPY' || currency === 'BDT') {
    return new Intl.NumberFormat(currency === 'BDT' ? 'en-BD' : 'ja-JP', {
      style: 'currency',
      currency: currency,
    }).format(Math.round(converted));
  }
  
  return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency: currency,
  }).format(converted);
}

interface PriceProps {
  amount: number;
  className?: string;
}

export function Price({ amount, className }: PriceProps) {
  const currency = useStore(state => state.currency);
  return <span className={className}>{formatPriceWithCurrency(amount, currency)}</span>;
}

export function usePrice(amount: number) {
  const currency = useStore(state => state.currency);
  return formatPriceWithCurrency(amount, currency);
}

export function useCurrencyConverter() {
  const currency = useStore(state => state.currency);
  const rate = exchangeRates[currency] || 1;
  
  return {
    currency,
    rate,
    convert: (amount: number) => amount * rate,
    format: (amount: number) => formatPriceWithCurrency(amount, currency)
  };
}
