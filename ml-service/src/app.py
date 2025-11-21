from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime, timedelta
import random

app = Flask(__name__)
CORS(app)


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "message": "ML service running"})


@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json() or {}
    symbol = (data.get("symbol") or "AAPL").upper()

    # Dummy forecast for next 7 days
    today = datetime.utcnow().date()
    base_price = 160.0

    forecast = []
    for i in range(1, 8):
        date = today + timedelta(days=i)
        base_price += random.uniform(-2, 2)
        forecast.append({
            "date": date.isoformat(),
            "predicted_close": round(base_price, 2)
        })

    response = {
        "symbol": symbol,
        "forecast": forecast,
        "metrics": {  # dummy metrics
            "rmse": 1.23,
            "mae": 0.98
        }
    }
    return jsonify(response)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
