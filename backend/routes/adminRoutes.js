const express   = require("express");
const Portfolio = require("../models/Portfolio");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// All admin routes require: logged in + admin role
router.use(protect, adminOnly);


// ── GET /api/admin/portfolios  ──  Get ALL portfolios ─────────────────────────
router.get("/portfolios", async (req, res) => {
  try {
    const portfolios = await Portfolio.find()
      .sort({ submittedAt: -1, createdAt: -1 });
    res.json(portfolios);
  } catch (error) {
    console.error("Admin get portfolios error:", error.message);
    res.status(500).json({ detail: "Server error." });
  }
});


// ── PUT /api/admin/portfolio/:id/approve ──────────────────────────────────────
router.put("/portfolio/:id/approve", async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) {
      return res.status(404).json({ detail: "Portfolio not found." });
    }

    portfolio.status        = "approved";
    portfolio.reviewedAt    = new Date();
    portfolio.reject_reason = null;
    await portfolio.save();

    res.json({ message: "Portfolio approved successfully." });
  } catch (error) {
    console.error("Approve error:", error.message);
    res.status(500).json({ detail: "Server error." });
  }
});


// ── PUT /api/admin/portfolio/:id/reject ───────────────────────────────────────
router.put("/portfolio/:id/reject", async (req, res) => {
  try {
    const { reason } = req.body;
    if (!reason || reason.trim().length < 5) {
      return res.status(400).json({ detail: "Please provide a rejection reason (min 5 chars)." });
    }

    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) {
      return res.status(404).json({ detail: "Portfolio not found." });
    }

    portfolio.status        = "rejected";
    portfolio.reject_reason = reason;
    portfolio.reviewedAt    = new Date();
    await portfolio.save();

    res.json({ message: "Portfolio rejected." });
  } catch (error) {
    console.error("Reject error:", error.message);
    res.status(500).json({ detail: "Server error." });
  }
});


module.exports = router;