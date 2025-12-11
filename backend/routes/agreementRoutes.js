import express from "express";
import { generateAgreement } from "../controllers/agreementController.js";
const router = express.Router();
router.post("/", generateAgreement);
export default router;
