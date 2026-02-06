import React, { useState, useEffect } from 'react';
import '../styles/CurrencyList.css';

import Title from './ui/Title';
import Loader from './ui/Loader';
import ErrorMessage from './ui/ErrorMessage';
import CurrencyRow from './ui/CurrencyRow';

const CURRENCY_INFO = {
  IDR: { name: 'Indonesian Rupiah' },
  EUR: { name: 'Euro' },
  JPY: { name: 'Japanese Yen' },
  INR: { name: 'Indian Rupee' },
  CNY: { name: 'Chinese Yuan' },
  CAD: { name: 'Canadian Dollar' },
  AUD: { name: 'Australian Dollar' },
};

const API_URL =
  'https://api.forexrateapi.com/v1/latest?api_key=341eabedf3a724a3b049eaefdb8a1561&base=USD&currencies=IDR,EUR,JPY,INR,CNY,CAD,AUD';

function CurrencyList() {
  const [currencyData, setCurrencyData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        if (!data.success || !data.rates) {
          throw new Error('API response invalid');
        }

        const transformedData = Object.keys(data.rates).map(code => ({
          code,
          name: CURRENCY_INFO[code]?.name || code,
          amount: data.rates[code].toFixed(5),
        }));

        setCurrencyData(transformedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="currency-list-wrapper" style={{ textAlign: 'center', marginTop: '50px' }}>
        <Title text="Kurs Mata Uang Real-Time (vs USD)" />
        <Loader text="Memuat data kurs..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="currency-list-wrapper" style={{ textAlign: 'center', marginTop: '50px' }}>
        <Title text="Kurs Mata Uang Real-Time (vs USD)" />
        <ErrorMessage message={error} />
      </div>
    );
  }

  return (
    <div className="currency-list-wrapper">
      <Title text="Kurs Mata Uang Real-Time (vs USD)" />

      <div className="currency-list-container">

        <CurrencyRow
          code="USD"
          name="US Dollar"
          amount="1.00000"
          isBase
        />

        <div className="currency-list">
          {currencyData.map(currency => (
            <CurrencyRow
              key={currency.code}
              code={currency.code}
              name={currency.name}
              amount={currency.amount}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CurrencyList;
