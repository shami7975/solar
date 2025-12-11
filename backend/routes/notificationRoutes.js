import express from "express";
import { notifyUser } from "../controllers/notificationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Apply middleware on route, not when importing
router.post("/", protect, notifyUser);

export default router;
