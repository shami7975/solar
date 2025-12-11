import express from "express";
import {
  scheduleInspection,
  finalDecision,
  generateAgreement,
} from "../controllers/cebController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Officer schedules inspection
router.post("/schedule", protect, scheduleInspection);

// Officer gives final decision
router.post("/decision", protect, finalDecision);

// Officer generates agreement
router.post("/agreement", protect, generateAgreement);

export default router;
