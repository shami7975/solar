import express from "express";
import {
  createApplication,
  getAllApplications,
  getUserApplications,
  updateApplicationStatus,
  getLatestUserApplication
} from "../controllers/applicationController.js";
import { upload } from "../utils/fileUpload.js";

const router = express.Router();

router.post(
  "/",
  upload.fields([
    { name: "nic_file", maxCount: 1 },
    { name: "bank_doc", maxCount: 1 },
    { name: "bill_file", maxCount: 1 },
    { name: "property_doc", maxCount: 1 }
  ]),
  createApplication
);

// officer
router.get("/officer", getAllApplications);
router.put("/:id", updateApplicationStatus);
router.get("/status/:user_id", getLatestUserApplication);


// customer
router.get("/user/:user_id", getUserApplications);

export default router;
