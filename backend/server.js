import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

// Routes
import fraudRoutes from "./routes/fraudRoutes.js";

// Middleware
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/api", fraudRoutes);



app.use(notFoundHandler);


app.use(errorHandler);

app.listen(PORT, () => {
  console.log("  🛡️  FraudGuard AI Backend Server is running");
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API health check: http://localhost:${PORT}/api/health`);
  console.log(
    `  ✓ Predict endpoint: POST http://localhost:${PORT}/api/predict`
  );
  
});
