import Application from "../models/Application.js";
import { sendEmail } from "../utils/emailService.js";
import { sendSMS } from "../utils/smsService.js";


// Officer – fetch all customer applications
export const getAllApplications = async (req, res) => {
  try {
    const apps = await Application.findAll({ order: [["created_at", "DESC"]] });
    res.json(apps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch applications" });
  }
};

// Officer – update application review status
export const reviewApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const app = await Application.findByPk(id);
    if (!app) return res.status(404).json({ message: "Application not found" });

    app.status = status;
    await app.save();

    // Notifications
    sendEmail(app.customer_name, "Application Status Updated", `Your application is now ${status}.`);
    sendSMS("+947XXXXXXXX", `Your solar application is now ${status}.`);

    res.json({ message: "Application status updated successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update status" });
  }
};
