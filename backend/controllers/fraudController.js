import { callPythonModel } from "../utils/pythonModel.js";
import fs from "fs";

export const getHealthStatus = (req, res) => {
  res.json({ status: "OK", message: "Backend Running" });
};

// single prediction
export const predictFraud = (req, res) => {
  try {
    const { type, amount, old_balance, new_balance } = req.body;
    
    // Validate inputs...
    if (!type || amount === undefined) {
      return res.status(400).json({ status: "error", message: "Missing fields" });
    }

    const inputData = {
      type: String(type),
      amount: parseFloat(amount),
      old_balance: parseFloat(old_balance),
      new_balance: parseFloat(new_balance),
    };

    // Pass as JSON string inside an array
    callPythonModel([JSON.stringify(inputData)], (error, result) => {
      if (error) return res.status(500).json({ status: "error", details: error });
      res.json({ status: "success", data: result });
    });

  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

// bulk prediction
export const predictBulkFraud = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ status: "error", message: "No file uploaded" });
    }

    const filePath = req.file.path;

    // Pass file path as a single argument
    callPythonModel([filePath], (error, result) => {
      // Cleanup 
      fs.unlink(filePath, (err) => {
        if (err) console.error("Failed to delete temp file:", err);
      });

      if (error) {
        return res.status(500).json({ status: "error", details: error });
      }

      res.json({ status: "success", data: result });
    });

  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};