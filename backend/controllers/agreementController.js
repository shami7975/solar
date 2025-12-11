import fs from "fs";
import path from "path";
import Agreement from "../models/Agreement.js";
import sendEmail from "../utils/emailService.js";

export const generateAgreement = async (req, res) => {
  try {
    const { application_id, kwh, period, conditions } = req.body;
    const fileDir = path.join(process.cwd(), "uploads");
    if (!fs.existsSync(fileDir)) fs.mkdirSync(fileDir);

    const filePath = path.join(fileDir, `agreement-${application_id}.txt`);
    const content = `Agreement\nApplication: ${application_id}\nKWh: ${kwh}\nPeriod: ${period}\nConditions: ${conditions}`;
    fs.writeFileSync(filePath, content);

    const agreement = await Agreement.create({ application_id, kwh, period, conditions, file_path: filePath });
    await sendEmail("customer@example.com", "Agreement Ready",
      `<p>Your agreement is ready. Please review it in your dashboard.</p>`);
    res.json(agreement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
