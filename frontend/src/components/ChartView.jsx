import React from "react";
import { formatDate } from "../utils/format";

function ChartView({ historicalData, forecastData }) {
  const combined = [
    ...historicalData.map((d) => ({ ...d, type: "historical" })),
    ...forecastData.map((d) => ({
      date: d.date,
      close: d.predicted_close,
      type: "forecast"
    }))
  ];

  if (!combined.length) return <p>No data to display.</p>;

  const prices = combined.map((d) => d.close);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  const normalize = (price) =>
    max === min ? 50 : 100 - ((price - min) / (max - min)) * 100;

  return (
    <div className="chart-wrapper">
      <div className="chart">
        {combined.map((point, idx) => (
          <div
            key={idx}
            className={`chart-point ${point.type}`}
            style={{
              left: `${(idx / (combined.length - 1 || 1)) * 100}%`,
              top: `${normalize(point.close)}%`
            }}
            title={`${formatDate(point.date)}: ${point.close}`}
          />
        ))}
      </div>
      <div className="chart-legend">
        <span className="legend-item">
          <span className="legend-dot historical-dot" /> Historical
        </span>
        <span className="legend-item">
          <span className="legend-dot forecast-dot" /> Forecast
        </span>
      </div>
    </div>
  );
}

export default ChartView;
