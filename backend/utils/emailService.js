import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// ✅ Create reusable transporter object using Gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ✅ Named export (so we can use { sendEmail })
export const sendEmail = async (to, subject, text, html = null) => {
  try {
    await transporter.sendMail({
      from: `"Solar Installation System" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log(`✅ Email sent to ${to}`);
  } catch (error) {
    console.error("❌ Email sending failed:", error.message);
  }
};
