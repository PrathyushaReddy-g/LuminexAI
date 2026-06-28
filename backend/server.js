import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import chatRoutes from "./routes/chatRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import databaseRoutes from "./routes/databaseRoutes.js";

dotenv.config();

const app = express();

// ======================
// Middlewares
// ======================

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================
// Health Check
// ======================

app.get("/", (req, res) => {
  res.send("🚀 Luminex AI Backend Running Successfully");
});

// ======================
// API Routes
// ======================

// Chat APIs
app.use("/api", chatRoutes);

// CSV Upload APIs
app.use("/api", uploadRoutes);

// Database Connection APIs
app.use("/api/database", databaseRoutes);

// ======================
// 404 Handler
// ======================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// ======================
// Global Error Handler
// ======================

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ======================
// Start Server
// ======================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});