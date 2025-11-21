const express = require("express");
const router = express.Router();
const { getHistorical, getForecast } = require("../controllers/stockController");

// GET /api/stock/historical/:symbol
router.get("/historical/:symbol", getHistorical);

// GET /api/stock/predict/:symbol
router.get("/predict/:symbol", getForecast);

module.exports = router;
