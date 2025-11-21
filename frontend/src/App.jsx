import React, { useState } from "react";
import "./styles/global.css";
import Header from "./components/Header";
import StockForm from "./components/StockForm";
import ChartView from "./components/ChartView";
import ForecastResults from "./components/ForecastResults";
import Loader from "./components/Loader";
import { getHistorical, getForecast } from "./services/api";

function App() {
  const [symbol, setSymbol] = useState("");
  const [historical, setHistorical] = useState([]);
  const [forecast, setForecast] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async (inputSymbol) => {
    try {
      setError("");
      setLoading(true);
      setSymbol(inputSymbol);

      const histRes = await getHistorical(inputSymbol);
      setHistorical(histRes.data || histRes);

      const forecastRes = await getForecast(inputSymbol);
      setForecast(forecastRes.forecast || []);
      setMetrics(forecastRes.metrics || null);
    } catch (err) {
      console.error(err);
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="container">
        <section className="card">
          <StockForm onSubmit={handleFetch} />
          {loading && <Loader />}
          {error && <p className="error-text">{error}</p>}
        </section>

        {(historical.length > 0 || forecast.length > 0) && (
          <section className="card">
            <h2 className="section-title">
              {symbol ? `${symbol} Price & Forecast` : "Stock Chart"}
            </h2>
            <ChartView historicalData={historical} forecastData={forecast} />
          </section>
        )}

        {forecast.length > 0 && (
          <section className="card">
            <ForecastResults forecast={forecast} metrics={metrics} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
