const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const stockRoutes = require("./routes/stockRoutes");
const { notFound, errorHandler } = require("./utils/errorHandler");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend API running" });
});

app.use("/api/stock", stockRoutes);

// 404 + error handler
app.use(notFound);
app.use(errorHandler);

module.exports = app;
