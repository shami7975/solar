/*
  controllers/payhereController.js
  Exports the functions expected by paymentsRoutes.js:
    - startPayment
    - paymentCallback
    - paymentReturn
    - paymentIPN

  Also includes backward-compatible aliases and a default export.
  Replace stub logic with your real PayHere integration code later.
*/

export const startPayment = async (req, res) => {
  // Example: prepare payment request & return PayHere form data / redirect URL
  console.log("startPayment body:", req.body || "<no body>");
  // TODO: build PayHere payload, save order, return redirect / form data
  res.status(200).json({ ok: true, message: "startPayment received", data: req.body || {} });
};

export const paymentCallback = (req, res) => {
  // PayHere server to server callback (POST)
  console.log("paymentCallback body:", req.body || "<no body>");
  // TODO: verify signature, update DB, respond 200
  res.status(200).json({ ok: true, message: "payment callback received" });
};

export const paymentReturn = (req, res) => {
  // Browser return after payment (GET)
  console.log("paymentReturn query:", req.query || {});
  res.status(200).send("Payment return received");
};

export const paymentIPN = (req, res) => {
  // Another name sometimes used for notifications
  console.log("paymentIPN body:", req.body || "<no body>");
  res.status(200).json({ ok: true });
};

// Backward-compatible aliases (in case other code imports old names)
export const payhereStart = startPayment;
export const payhereCallback = paymentCallback;
export const payhereReturn = paymentReturn;
export const payhereIPN = paymentIPN;

// Default export
export default {
  startPayment,
  paymentCallback,
  paymentReturn,
  paymentIPN,
  payhereStart,
  payhereCallback,
  payhereReturn,
  payhereIPN
};
