import express from "express";
import multer from "multer";
import csv from "csv-parser";
import fs from "fs";

const router = express.Router();

// Store uploaded file temporarily

const upload = multer({
  dest: "uploads/",
});

// In-memory storage for CSV data

let csvData = [];

// ======================
// Upload CSV
// ======================

router.post(
  "/upload",
  upload.single("file"),
  async (req, res) => {
    try {
      csvData = [];

      fs.createReadStream(req.file.path)
        .pipe(csv())
        .on("data", (row) => {
          csvData.push(row);
        })
        .on("end", () => {
          // delete temp file
          fs.unlinkSync(req.file.path);

          res.json({
            message: "CSV uploaded successfully",
            rows: csvData.length,
            preview: csvData.slice(0, 10),
          });
        });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        error: "CSV upload failed",
      });
    }
  }
);

// ======================
// Get CSV Data
// ======================

router.get("/csv-data", (req, res) => {
  res.json(csvData);
});

export default router;