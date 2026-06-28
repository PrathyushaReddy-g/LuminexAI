import express from "express";
import { setConnection } from "../database/connectionManager.js";
import { getSchema } from "../database/schemaService.js";

const router = express.Router();

// ========================
// Test / Save Connection
// ========================

router.post("/connect", async (req, res) => {
  try {
    const config = req.body;

    await setConnection(config);

    res.json({
      success: true,
      message: "Database connected successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// ========================
// Get Schema
// ========================

router.get("/schema", async (req, res) => {
  try {
    const schema = await getSchema();

    res.json(schema);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

export default router;