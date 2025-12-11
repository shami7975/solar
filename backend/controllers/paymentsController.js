import crypto from "crypto";
import Payment from "../models/Payment.js";
import User from "../models/User.js";

export const startPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;

    const payment = await Payment.findByPk(paymentId);
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    const user = await User.findByPk(payment.user_id);

    const orderId = `ORDER_${paymentId}_${Date.now()}`;
    payment.payhere_order_id = orderId;
    await payment.save();

    const merchant_id = process.env.PAYHERE_MERCHANT_ID;
    const merchant_secret = process.env.PAYHERE_MERCHANT_SECRET;

    const hash = crypto
      .createHash("md5")
      .update(
        merchant_id +
          orderId +
          payment.amount.toFixed(2) +
          "LKR" +
          crypto.createHash("md5").update(merchant_secret).digest("hex")
      )
      .digest("hex")
      .toUpperCase();

    const payload = {
      merchant_id,
      return_url: "http://localhost:3000/pay-success",
      cancel_url: "http://localhost:3000/pay-failed",
      notify_url: "http://localhost:5000/api/payments/callback",

      order_id: orderId,
      items: payment.type,
      amount: payment.amount,
      currency: "LKR",

      first_name: user.name,
      email: user.email,
      phone: "0700000000",
      address: "Sri Lanka",
      city: "Colombo",

      hash
    };

    res.json({ url: "https://sandbox.payhere.lk/pay/checkout", payload });
  } catch (err) {
    console.error("PayHere ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
