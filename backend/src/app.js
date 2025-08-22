// app.js
const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");

const app = express();

// ========================
// Middleware
// ========================

// Enable CORS for your frontend
app.use(cors({ origin: "http://localhost:3001" }));

// Parse JSON requests
app.use(express.json());

// ========================
// Routes
// ========================

// API routes
app.use("/api", userRoutes);

// Debug / Health check route
app.get("/debug/db", (req, res) => {
  res.status(200).json({
    ok: true,
    message: "Backend is running!"
  });
});

module.exports = app;
