import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import Invoice from "../models/Invoice.js";
import Payment from "../models/Payment.js";

export const generateInvoice = async (req, res) => {
  try {
    const { payment_id } = req.params;
    const payment = await Payment.findByPk(payment_id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    const pdfDir = path.join(process.cwd(), "uploads");
    if (!fs.existsSync(pdfDir)) fs.mkdirSync(pdfDir);

    const pdfPath = path.join(pdfDir, `invoice-${payment.id}.pdf`);
    const doc = new PDFDocument();
    doc.pipe(fs.createWriteStream(pdfPath));
    doc.fontSize(20).text("Solar Installation Invoice", { align: "center" });
    doc.moveDown().fontSize(12)
      .text(`Payment ID: ${payment.id}`)
      .text(`Type: ${payment.type}`)
      .text(`Amount: Rs ${payment.amount}`)
      .text(`Date: ${new Date().toLocaleDateString()}`);
    doc.end();

    await Invoice.update({ pdf_url: pdfPath }, { where: { payment_id } });
    res.json({ message: "Invoice generated", pdf_url: pdfPath });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
