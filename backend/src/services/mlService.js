const axios = require("axios");

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || "http://127.0.0.1:8000";

exports.requestForecast = async (symbol) => {
  try {
    const res = await axios.post(`${ML_SERVICE_URL}/predict`, { symbol });
    return res.data;
  } catch (error) {
    console.error("Error calling ML service:", error.message);
    // safe fallback so frontend can still work
    return {
      symbol,
      forecast: [],
      message: "ML service not available",
      error: true
    };
  }
};
