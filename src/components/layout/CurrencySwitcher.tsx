import React from 'react';
import { useStore } from '../../store';
import { exchangeRates } from '../ui/Price';

export function CurrencySwitcher() {
  const currency = useStore(state => state.currency);
  const setCurrency = useStore(state => state.setCurrency);

  return (
    <select
      value={currency}
      onChange={(e) => setCurrency(e.target.value)}
      className="bg-transparent border border-transparent hover:border-gray-500 rounded p-1 text-xs font-bold focus:outline-none cursor-pointer"
      title="Select Currency"
    >
      {Object.keys(exchangeRates).map(curr => (
        <option key={curr} value={curr} className="text-black">
          {curr}
        </option>
      ))}
    </select>
  );
}
