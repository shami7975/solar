import EnergyReport from "../models/EnergyReport.js";

export const getDashboard = async (req, res) => {
  try {
    const { user_id } = req.params;
    const reports = await EnergyReport.findAll({ where: { user_id } });
    const totalKwh = reports.reduce((a, r) => a + Number(r.kwh_generated), 0);
    const totalCO2 = reports.reduce((a, r) => a + Number(r.co2_prevented), 0);
    res.json({ totalKwh, totalCO2, reports });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
