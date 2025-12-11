import express from "express";
import { getAllApplications, reviewApplication } from "../controllers/officerController.js";

const router = express.Router();

router.get("/applications", getAllApplications);
router.put("/applications/:id/review", reviewApplication);

export default router;
