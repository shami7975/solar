import Application from "../models/Application.js";
import fs from "fs";
import path from "path";

// 🟢 Officer schedules inspection
export const scheduleInspection = async (req, res) => {
  try {
    const { application_id, date } = req.body;
    const app = await Application.findByPk(application_id);
    if (!app) return res.status(404).json({ message: "Application not found" });

    app.status = "site_visit";
    app.notes = `Inspection scheduled on ${date}`;
    await app.save();

    res.json({ message: "Inspection scheduled", app });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🟢 Officer approval/rejection
export const finalDecision = async (req, res) => {
  try {
    const { application_id, decision, remarks } = req.body;
    const app = await Application.findByPk(application_id);
    if (!app) return res.status(404).json({ message: "Application not found" });

    app.status = decision === "approve" ? "approved" : "rejected";
    app.notes = remarks;
    await app.save();

    res.json({ message: "Final decision saved", app });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🟢 Generate agreement after approval
export const generateAgreement = async (req, res) => {
  try {
    const { application_id, kwh, period, conditions } = req.body;
    const filePath = path.join("uploads", `agreement-${application_id}.txt`);
    const content = `Agreement for Application ${application_id}\nKWh:${kwh}\nPeriod:${period}\nConditions:${conditions}`;
    fs.writeFileSync(filePath, content);

    res.json({ message: "Agreement generated", file: filePath });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
