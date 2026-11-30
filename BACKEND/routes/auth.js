const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const User = require("../models/User");

// Register
router.post("/register", async (req, res) => {
  let { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Missing email or password" });
  }

  email = String(email).trim().toLowerCase();

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashedPassword });
    return res.json({ message: "Registration successful" });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "Account already exists" });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: "Use institute emails only (@nitkkr.ac.in)" });
    }
    return res.status(500).json({ error: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  let { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Missing email or password" });
  }

  email = String(email).trim().toLowerCase();

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Wrong password" });

    req.session.user = { email: user.email, _id: user._id };
    return res.json({ message: "Login successful", email: user.email });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
});

// Logout
router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ error: "Logout failed" });
    res.clearCookie("connect.sid");
    return res.json({ message: "Logged out" });
  });
});

// Auth status
router.get("/auth-status", (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ loggedIn: true, email: req.session.user.email });
  }
  return res.json({ loggedIn: false });
});

// Pro auth
router.post("/pro-auth", (req, res) => {
  const { specialPassword } = req.body;
  const SPECIAL_PASSWORD = process.env.PRO_SPECIAL_PASSWORD;
  const SECRET = process.env.SESSION_SECRET || "hostel_secret";

  if (!SPECIAL_PASSWORD) {
    return res.status(500).json({ error: "Server misconfiguration" });
  }

  if (specialPassword === SPECIAL_PASSWORD) {
    req.session.proAccess = true;
    // Generate a token so pro access works even without cookies
    const proToken = crypto.createHmac("sha256", SECRET).update(SPECIAL_PASSWORD).digest("hex");
    return res.json({ message: "Pro access granted", proToken });
  } else {
    return res.status(401).json({ error: "Invalid password" });
  }
});

// Check pro status
router.get("/pro-status", (req, res) => {
  // Check session first, then fall back to token header
  if (req.session && req.session.proAccess) {
    return res.json({ proAccess: true });
  }

  const token = req.headers["x-pro-token"];
  if (token) {
    const SPECIAL_PASSWORD = process.env.PRO_SPECIAL_PASSWORD;
    const SECRET = process.env.SESSION_SECRET || "hostel_secret";
    const expected = crypto.createHmac("sha256", SECRET).update(SPECIAL_PASSWORD).digest("hex");
    if (token === expected) {
      return res.json({ proAccess: true });
    }
  }

  res.json({ proAccess: false });
});

// Debug: list users (dev only)
router.get("/debug/users", async (req, res) => {
  try {
    const users = await User.find({}, { password: 0, __v: 0 }).lean();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Error fetching users" });
  }
});

module.exports = router;
