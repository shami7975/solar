import cron from "node-cron";
import Bid from "../models/Bid.js";

export const startCronJobs = () => {
  cron.schedule("0 * * * *", async () => {
    const now = new Date();
    const expired = await Bid.update(
      { status: "expired" },
      { where: { status: "pending", expires_at: { [Op.lt]: now } } }
    );
    if (expired[0] > 0) console.log(`🕒 Expired ${expired[0]} bids`);
  });
};
