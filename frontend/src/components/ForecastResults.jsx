import React from "react";
import { formatDate } from "../utils/format";

function ForecastResults({ forecast, metrics }) {
  return (
    <div>
      <h2 className="section-title">Forecast Details</h2>

      {metrics && (
        <div className="metrics">
          <p>
            <strong>RMSE:</strong> {metrics.rmse}
          </p>
          <p>
            <strong>MAE:</strong> {metrics.mae}
          </p>
        </div>
      )}

      <table className="forecast-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Predicted Close</th>
          </tr>
        </thead>
        <tbody>
          {forecast.map((row, idx) => (
            <tr key={idx}>
              <td>{formatDate(row.date)}</td>
              <td>{row.predicted_close}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ForecastResults;
