const express   = require("express");
const Portfolio = require("../models/Portfolio");

const router = express.Router();


// ── GET /api/portfolios/approved ──────────────────────────────────────────────
router.get("/approved", async (req, res) => {
  try {
    const portfolios = await Portfolio.find({ status: "approved" })
      .sort({ reviewedAt: -1 })
      .select("-__v"); // exclude mongoose version field

    res.json(portfolios);
  } catch (error) {
    console.error("Public gallery error:", error.message);
    res.status(500).json({ detail: "Server error." });
  }
});


module.exports = router;