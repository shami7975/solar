import Bid from "../models/Bid.js";
import Application from "../models/Application.js";
import Installer from "../models/Installer.js";
import User from "../models/User.js";

/**
 * Create a new bid (installer)
 */
export const createBid = async (req, res) => {
  try {
    const { application_id, amount, note } = req.body;
    const installer_id = req.user.id;

    const bid = await Bid.create({
      application_id,
      installer_id,
      amount,
      note,
      status: "pending",
    });

    res.json({ message: "Bid created successfully", bid });
  } catch (error) {
    console.error("❌ createBid Error:", error);
    res.status(500).json({ message: "Failed to create bid", error: error.message });
  }
};

/**
 * Get all bids for a specific application (customer view)
 */
export const getBidsForApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const bids = await Bid.findAll({
      where: { application_id: id },
      include: [
        { model: Installer, as: "installer", include: [{ model: User, as: "user" }] },
      ],
    });
    res.json(bids);
  } catch (error) {
    console.error("❌ getBidsForApplication Error:", error);
    res.status(500).json({ message: "Failed to fetch bids", error: error.message });
  }
};

/**
 * Officer view - get all pending bids
 */
export const getPendingBids = async (req, res) => {
  try {
    const bids = await Bid.findAll({
      where: { status: "pending" },
      include: [
        { model: Application, as: "application" },
        { model: Installer, as: "installer", include: [{ model: User, as: "user" }] },
      ],
    });
    res.json(bids);
  } catch (error) {
    console.error("❌ getPendingBids Error:", error);
    res.status(500).json({ message: "Failed to fetch pending bids", error: error.message });
  }
};

/**
 * Officer accepts or rejects a bid
 */
export const acceptBid = async (req, res) => {
  try {
    const { bid_id, decision } = req.body; // decision = "accepted" or "rejected"

    const bid = await Bid.findByPk(bid_id);
    if (!bid) return res.status(404).json({ message: "Bid not found" });

    bid.status = decision;
    await bid.save();

    // If accepted → mark all other bids for the same application as rejected
    if (decision === "accepted") {
      await Bid.update(
        { status: "rejected" },
        { where: { application_id: bid.application_id, id: { [Op.ne]: bid.id } } }
      );
    }

    res.json({ message: "Bid status updated", bid });
  } catch (error) {
    console.error(" acceptBid Error:", error);
    res.status(500).json({ message: "Failed to update bid status", error: error.message });
  }
};
