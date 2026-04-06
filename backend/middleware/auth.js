const jwt  = require("jsonwebtoken");
const User = require("../models/User");

// ── protect: verify JWT and attach user to req ────────────────────────────────
const protect = async (req, res, next) => {
  try {
    // Token comes in header:  Authorization: Bearer <token>
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ detail: "No token provided. Please login." });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the full user (minus password) to the request
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ detail: "User not found. Token invalid." });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ detail: "Invalid or expired token." });
  }
};

// ── adminOnly: must be logged in AND have role = "admin" ──────────────────────
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ detail: "Admin access required." });
  }
};

module.exports = { protect, adminOnly };