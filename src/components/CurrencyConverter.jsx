import React, { useState, useEffect } from "react";
import "../styles/CurrencyConverter.css";

import Title from "./ui/Title";
import Input from "./ui/Input";
import Button from "./ui/Button";
import Result from "./ui/Result";

const API_URL =
  "https://api.forexrateapi.com/v1/latest?api_key=341eabedf3a724a3b049eaefdb8a1561&base=USD&currencies=IDR";

function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRate = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!data.success || !data.rates?.IDR) {
          throw new Error("Gagal mengambil rate.");
        }

        setRate(data.rates.IDR);
      } catch (err) {
        setError("Gagal mengambil data kurs.");
      }
    };

    fetchRate();
  }, []);

  const convertToIDR = () => {
    if (amount === "" || isNaN(amount)) {
      setResult("Masukkan angka yang valid.");
      return;
    }

    if (!rate) {
      setResult("Rate belum tersedia.");
      return;
    }

    setResult((amount * rate).toFixed(2));
  };

  return (
    <div className="converter-wrapper">
      <Title text="Konversi USD ke IDR" />

      <div className="converter-card">
        <Input
          label="Masukkan Jumlah (USD):"
          value={amount}
          placeholder="Contoh: 10"
          onChange={(e) => setAmount(e.target.value)}
        />

        <Button text="Konversi" onClick={convertToIDR} />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <Result result={result} />
      </div>
    </div>
  );
}

export default CurrencyConverter;
