import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { sendEmail } from "../utils/emailService.js";
import { sendSMS } from "../utils/smsService.js";

// 🧩 REGISTER USER
export const register = async (req, res) => {
  try {
    const { name, email, password, role, organization } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if user already exists
    const existing = await User.findOne({ where: { email } });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    // Prepare user data based on role
    const userData = {
      name,
      email,
      password: hashed,
      role,
    };

    // ✅ Only installers have organization_id
    if (role === "installer") {
      userData.organization_id = organization || null;
    }

    // Create the new user
    const user = await User.create(userData);

    // Send email notification
    await sendEmail(
      email,
      "Welcome to Solar Installation System",
      `Hello ${name}, your account has been created successfully. ${
        role === "installer" ? "Please await verification by CEB officer." : ""
      }`
    );

    // Send SMS notification (if configured)
    await sendSMS(
      "+94712345678",
      `Welcome ${name}! Your account has been registered successfully.`
    );

    res.status(201).json({ message: "Registered successfully", user });
  } catch (err) {
    console.error("❌ Registration error:", err);
    res.status(500).json({ error: err.message });
  }
};

// 🧩 LOGIN USER
export const login = async (req, res) => {
  try {
    console.log("📩 Login attempt:", req.body);

    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) {
      console.log("❌ User not found:", email);
      return res.status(404).json({ message: "User not found" });
    }

    console.log("✅ User found:", user.email, "role:", user.role);

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      console.log("❌ Invalid password for:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log("✅ Login successful for:", email);
    res.json({ token, user });
  } catch (err) {
    console.error("💥 Login error:", err);
    res.status(500).json({ error: err.message });
  }
};

// 🧩 VERIFY INSTALLER (for officers)
export const verifyInstaller = async (req, res) => {
  try {
    const installer = await User.findByPk(req.params.id);

    if (!installer || installer.role !== "installer") {
      return res.status(404).json({ message: "Installer not found" });
    }

    installer.verified = true;
    await installer.save();

    await sendEmail(
      installer.email,
      "Verification Approved",
      `Hello ${installer.name}, your installer account has been verified by CEB.`
    );

    await sendSMS(
      "+94712345678",
      `Your installer account has been verified by CEB.`
    );

    res.json({ message: "Installer verified successfully" });
  } catch (err) {
    console.error("❌ Verification error:", err);
    res.status(500).json({ error: err.message });
  }
};
