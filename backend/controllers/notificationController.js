import nodemailer from 'nodemailer';
//import twilio from 'twilio';

// Twilio creds (set these in .env)
const client = null
export const sendEmail = async (to, subject, text) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  await transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text });
};

export const sendSMS = async (to, message) => {
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE,
    to
  });
};

// Example route logic
export const notifyUser = async (req, res) => {
  try {
    const { type, to, subject, message } = req.body;
    if (type === 'email') await sendEmail(to, subject, message);
    else await sendSMS(to, message);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
