// This is the starting point of the backend.
// It creates the Express server, loads settings from .env and connects to MongoDB.
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config(); // read the .env file
connectDB(); // connect to MongoDB

const app = express();

// Middleware: small helpers that run before our routes
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json()); // lets us read JSON sent from the frontend

// A simple test route to check that the server is working
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "NGO Volunteer API is running" });
});

// If no route matches, send a clear error
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// If any error happens, send it back in a clean format
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ success: false, message: "Server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
