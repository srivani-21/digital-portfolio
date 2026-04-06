/**
 * Run this ONCE to create an admin account.
 *
 * Usage:
 *   node seedAdmin.js
 *
 * Login credentials after running:
 *   Email:    admin@portfolio.com
 *   Password: admin123
 */

require("dotenv").config();
const mongoose = require("mongoose");
const User     = require("./models/User");

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const existing = await User.findOne({ email: "admin@portfolio.com" });
    if (existing) {
      console.log("⚠️  Admin already exists — skipping.");
      process.exit(0);
    }

    await User.create({
      name:     "Admin",
      email:    "admin@portfolio.com",
      password: "admin123",   // hashed automatically by User model
      role:     "admin",
    });

    console.log("✅ Admin user created!");
    console.log("   Email:    admin@portfolio.com");
    console.log("   Password: admin123");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    process.exit(1);
  }
};

seed();