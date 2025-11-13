// server.js - FINAL CORRECTED VERSION
require("dotenv").config();
const express = require("express");

const authRoutes = require("./routes/auth.routes");
const itemRoutes = require("./routes/item.routes");
const errorMiddleware = require("./middleware/error.middleware");
const db = require("./models");

const app = express();
const PORT = process.env.PORT || 5000;

// SIMPLE CORS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HEALTH CHECK - BEFORE error middleware!
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    message: "Backend is running",
  });
});

// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);

// ROOT ENDPOINT
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Universal CRUD API",
    endpoints: {
      health: "GET /health",
      auth: "POST /api/auth/register, POST /api/auth/login",
      items: "GET/POST/PUT/DELETE /api/items",
    },
  });
});

// 404 HANDLER
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ERROR HANDLING
app.use(errorMiddleware);

// START SERVER
db.sequelize
  .sync({ alter: false })
  .then(() => {
    console.log("✅ Database connected successfully");
    app.listen(PORT, () => {
      console.log("");
      console.log("═══════════════════════════════════════════");
      console.log("🚀 SERVER STARTED SUCCESSFULLY");
      console.log("═══════════════════════════════════════════");
      console.log(`Port: ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
      console.log("");
      console.log("Available endpoints:");
      console.log("  ✅ GET http://localhost:5001/");
      console.log("  ✅ GET http://localhost:5001/health");
      console.log("  ✅ POST http://localhost:5001/api/auth/register");
      console.log("  ✅ POST http://localhost:5001/api/auth/login");
      console.log("  ✅ GET http://localhost:5001/api/items");
      console.log("═══════════════════════════════════════════");
      console.log("");
    });
  })
  .catch((err) => {
    console.error("❌ Database connection error:", err);
    process.exit(1);
  });

module.exports = app;
