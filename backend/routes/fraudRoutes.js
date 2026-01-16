import express from "express";
import {
  getHealthStatus,
  predictFraud,
  predictBulkFraud, 
} from "../controllers/fraudController.js";
import upload from "../middleware/uploadMiddleware.js"; 

const router = express.Router();

router.get("/health", getHealthStatus);
router.post("/predict", predictFraud);


router.post("/bulk-predict", upload.single("file"), predictBulkFraud);

export default router;