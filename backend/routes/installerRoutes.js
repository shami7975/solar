import express from "express";
import {
  getInstallerStats,
  getInstallerPackages,
  createPackage,
  getInstallerBids,
  submitBid,
  getInstallerOrders,
} from "../controllers/installerController.js";

const router = express.Router();

// Installer routes
router.get("/:id/stats", getInstallerStats);
router.get("/:id/packages", getInstallerPackages);
router.post("/:id/packages", createPackage);
router.get("/:id/bids", getInstallerBids);
router.post("/:id/bids", submitBid);
router.get("/:id/orders", getInstallerOrders);

export default router;
