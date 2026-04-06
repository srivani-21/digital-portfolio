const express = require("express");
const jwt     = require("jsonwebtoken");
const User    = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

// ── Helper: generate JWT token ────────────────────────────────────────────────
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

// ── Helper: format user for response ─────────────────────────────────────────
const formatUser = (user) => ({
  id:    user._id,
  name:  user.name,
  email: user.email,
  role:  user.role,
});


// ── POST /api/auth/register ───────────────────────────────────────────────────
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate fields
    if (!name || !email || !password) {
      return res.status(400).json({ detail: "Please fill all fields." });
    }
    if (password.length < 6) {
      return res.status(400).json({ detail: "Password must be at least 6 characters." });
    }

    // Check duplicate email
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ detail: "Email already registered." });
    }

    // Create user (password hashed in model pre-save hook)
    const user = await User.create({ name, email, password });

    res.status(201).json({
      message: "Account created successfully",
      id: user._id,
    });
  } catch (error) {
    console.error("Register error:", error.message);
    res.status(500).json({ detail: "Server error during registration." });
  }
});


// ── POST /api/auth/login ──────────────────────────────────────────────────────
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ detail: "Please provide email and password." });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ detail: "Invalid email or password." });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ detail: "Invalid email or password." });
    }

    // Return token + user info
    res.json({
      access_token: generateToken(user._id),
      token_type:   "bearer",
      user:         formatUser(user),
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ detail: "Server error during login." });
  }
});


// ── GET /api/auth/me ──────────────────────────────────────────────────────────
router.get("/me", protect, async (req, res) => {
  try {
    res.json(formatUser(req.user));
  } catch (error) {
    res.status(500).json({ detail: "Server error." });
  }
});


module.exports = router;