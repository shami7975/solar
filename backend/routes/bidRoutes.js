import express from "express";
import { createBid, getBidsForApplication, acceptBid, getPendingBids } from "../controllers/bidController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createBid);
router.get("/application/:id", protect, getBidsForApplication);
router.post("/accept", protect, acceptBid);
router.get("/pending", protect, getPendingBids);

export default router;
