const mlService = require("../services/mlService");

// for now, fake some historical data (you can later connect to Yahoo/CSV)
const generateDummyHistorical = (symbol) => {
  const result = [];
  const today = new Date();
  let price = 150;

  for (let i = 60; i >= 1; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    price += (Math.random() - 0.5) * 2; // random walk
    result.push({
      date: d.toISOString().slice(0, 10),
      close: Number(price.toFixed(2)),
      symbol
    });
  }
  return result;
};

exports.getHistorical = async (req, res, next) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    // later you can read from CSV / Yahoo / DB
    const data = generateDummyHistorical(symbol);
    res.json({ symbol, data });
  } catch (err) {
    next(err);
  }
};

exports.getForecast = async (req, res, next) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const response = await mlService.requestForecast(symbol);
    res.json(response);
  } catch (err) {
    next(err);
  }
};
