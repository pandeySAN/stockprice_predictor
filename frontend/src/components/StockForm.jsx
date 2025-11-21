import React, { useState } from "react";

function StockForm({ onSubmit }) {
  const [symbol, setSymbol] = useState("AAPL");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!symbol.trim()) return;
    onSubmit(symbol.trim().toUpperCase());
  };

  return (
    <form className="stock-form" onSubmit={handleSubmit}>
      <label htmlFor="symbol">Stock Symbol</label>
      <input
        id="symbol"
        type="text"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        placeholder="e.g. AAPL"
      />
      <button type="submit">Get Forecast</button>
    </form>
  );
}

export default StockForm;
