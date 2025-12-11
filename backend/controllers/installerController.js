import { User, Package, Bid, Application, Order } from "../models/index.js";

// 1️⃣ Stats Summary
export const getInstallerStats = async (req, res) => {
  try {
    const { id } = req.params;

    const activeProjects = await Order.count({ where: { installer_id: id, status: "active" } });
    const completedProjects = await Order.count({ where: { installer_id: id, status: "completed" } });
    const activeBids = await Bid.count({ where: { installer_id: id, status: "pending" } });
    const revenue = await Order.sum("amount", { where: { installer_id: id } });

    res.json({
      activeProjects,
      completedProjects,
      activeBids,
      revenue: revenue || 0,
    });
  } catch (error) {
    console.error("Installer stats error:", error);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
};

// 2️⃣ Packages
export const getInstallerPackages = async (req, res) => {
  try {
    const { id } = req.params;
    const packages = await Package.findAll({ where: { installer_id: id } });
    res.json(packages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load packages" });
  }
};

export const createPackage = async (req, res) => {
  try {
    const { id } = req.params;
    const pkg = await Package.create({ ...req.body, installer_id: id });
    res.status(201).json(pkg);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create package" });
  }
};

// 3️⃣ Bids
export const getInstallerBids = async (req, res) => {
  try {
    const { id } = req.params;
    const bids = await Bid.findAll({
      where: { installer_id: id },
      include: [{ model: Application, as: "application" }],
    });
    res.json(bids);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load bids" });
  }
};

export const submitBid = async (req, res) => {
  try {
    const { id } = req.params;
    const { application_id, amount, message } = req.body;

    const bid = await Bid.create({
      installer_id: id,
      application_id,
      amount,
      message,
      status: "pending",
    });

    res.status(201).json(bid);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to submit bid" });
  }
};

// 4️⃣ Orders
export const getInstallerOrders = async (req, res) => {
  try {
    const { id } = req.params;
    const orders = await Order.findAll({
      where: { installer_id: id },
      include: [{ model: Application, as: "application" }],
      order: [["createdAt", "DESC"]],
      limit: 5,
    });
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to load orders" });
  }
};
