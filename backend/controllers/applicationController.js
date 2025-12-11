import Application from "../models/Application.js";

export const createApplication = async (req, res) => {
  try {
    console.log("📦 Body:", req.body);

    const {
      user_id,
      fullName,
      nic,
      phone,
      email,
      address,
      propertyType,
      roofType,
      roofArea,
      roofOrientation,
      shading,
      ownership,
      cebAccount,
      monthlyConsumption,
      monthlyBill,
      systemCapacity,
      connectionType,
      existingSolar
    } = req.body;

    if (!user_id)
      return res.status(400).json({ message: "User ID required" });

    const app = await Application.create({
      user_id,

      full_name: fullName,
      nic,
      phone,
      email,
      address,

      property_type: propertyType,
      roof_type: roofType,
      roof_area: roofArea,
      roof_orientation: roofOrientation,
      shading,
      ownership,

      ceb_account: cebAccount,
      monthly_consumption: monthlyConsumption,
      monthly_bill: monthlyBill,
      system_capacity: systemCapacity,
      connection_type: connectionType,
      existing_solar: existingSolar,

      nic_file: req.files?.nic_file?.[0]?.filename || null,
      bank_doc: req.files?.bank_doc?.[0]?.filename || null,
      bill_file: req.files?.bill_file?.[0]?.filename || null,
      property_doc: req.files?.property_doc?.[0]?.filename || null
    });

    res.json({ message: "Application submitted", app });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// Officer view
export const getAllApplications = async (req, res) => {
  try {
    const apps = await Application.findAll({ include: [User] });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Customer view
export const getUserApplications = async (req, res) => {
  try {
    const apps = await Application.findAll({
      where: { user_id: req.params.user_id }
    });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, site_visit_date, notes } = req.body;

    const app = await Application.findByPk(id);
    if (!app) return res.status(404).json({ message: "Application not found" });

    if (status) app.status = status;
    if (site_visit_date) app.site_visit_date = site_visit_date;
    if (notes) app.notes = notes;

    await app.save();

    res.json({ message: "Application updated successfully", app });
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ error: err.message });
  }
};
export const getLatestUserApplication = async (req, res) => {
  try {
    const { user_id } = req.params;

    const app = await Application.findOne({
      where: { user_id },
      order: [["createdAt", "DESC"]],
    });

    if (!app) return res.json({ exists: false });

    res.json({ exists: true, application: app });
  } catch (err) {
    console.error("Status fetch error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
