import React, { createContext, useContext, useState } from 'react';

const CurrencyContext = createContext();

// Exchange rates (in production, fetch from API)
const EXCHANGE_RATES = {
  USD: 1.0,
  EUR: 0.92,
  INR: 83.0,
};

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState('USD');

  const convert = (amountUSD) => {
    const rate = EXCHANGE_RATES[currency];
    return (amountUSD * rate).toFixed(2);
  };

  const formatPrice = (amountUSD) => {
    const converted = convert(amountUSD);
    const symbols = {
      USD: '$',
      EUR: '€',
      INR: '₹',
    };
    return `${symbols[currency]}${parseFloat(converted).toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, convert, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
};

