import express from "express";
import {
  startPayment,
  paymentCallback
} from "../controllers/payhereController.js";

const router = express.Router();

router.post("/start/:paymentId", startPayment);
router.post("/callback", paymentCallback);

export default router;
