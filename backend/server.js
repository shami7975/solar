// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import applicationRoutes from "./routes/applicationRoutes.js";
import paymentsRoutes from "./routes/paymentsRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/payments", paymentsRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Solar Installation backend is running");
});

// Start server only after DB connection
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB(); // <-- attempts to authenticate with PostgreSQL
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  } catch (err) {
    console.error("❌ Failed to start server due to DB error:", err);
    process.exit(1);
  }
})();
