import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL
});

export const getHistorical = async (symbol) => {
  const res = await api.get(`/stock/historical/${symbol}`);
  // backend shape: { symbol, data: [...] }
  return res.data;
};

export const getForecast = async (symbol) => {
  const res = await api.get(`/stock/predict/${symbol}`);
  return res.data;
};
