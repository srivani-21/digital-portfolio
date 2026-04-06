const express   = require("express");
const Portfolio = require("../models/Portfolio");
const { protect } = require("../middleware/auth");

const router = express.Router();


// ── POST /api/portfolio  ──  Create OR Update portfolio ───────────────────────
router.post("/", protect, async (req, res) => {
  try {
    const { personalInfo, skills, projects, achievements, experience } = req.body;
    const userId = req.user._id;

    const existing = await Portfolio.findOne({ userId });

    if (existing) {
      // If previously rejected, reset to draft when user edits
      const statusUpdate = existing.status === "rejected"
        ? { status: "draft", reject_reason: null }
        : {};

      await Portfolio.findOneAndUpdate(
        { userId },
        {
          $set: {
            userName:     req.user.name,
            userEmail:    req.user.email,
            personalInfo: personalInfo || {},
            skills:       skills       || [],
            projects:     projects     || [],
            achievements: achievements || [],
            experience:   experience   || [],
            ...statusUpdate,
          },
        },
        { new: true }
      );
      return res.json({ message: "Portfolio updated successfully" });
    }

    // Create new portfolio
    await Portfolio.create({
      userId,
      userName:    req.user.name,
      userEmail:   req.user.email,
      personalInfo: personalInfo || {},
      skills:       skills       || [],
      projects:     projects     || [],
      achievements: achievements || [],
      experience:   experience   || [],
      status:       "draft",
    });

    res.status(201).json({ message: "Portfolio created successfully" });
  } catch (error) {
    console.error("Save portfolio error:", error.message);
    res.status(500).json({ detail: "Server error saving portfolio." });
  }
});


// ── GET /api/portfolio/my ─────────────────────────────────────────────────────
router.get("/my", protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ detail: "No portfolio found." });
    }
    res.json(portfolio);
  } catch (error) {
    console.error("Get portfolio error:", error.message);
    res.status(500).json({ detail: "Server error." });
  }
});


// ── POST /api/portfolio/submit ────────────────────────────────────────────────
router.post("/submit", protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });

    if (!portfolio) {
      return res.status(404).json({ detail: "Create a portfolio first." });
    }
    if (portfolio.status === "pending") {
      return res.status(400).json({ detail: "Already submitted and under review." });
    }
    if (portfolio.status === "approved") {
      return res.status(400).json({ detail: "Portfolio is already approved." });
    }

    portfolio.status      = "pending";
    portfolio.submittedAt = new Date();
    portfolio.reject_reason = null;
    await portfolio.save();

    res.json({ message: "Portfolio submitted for review." });
  } catch (error) {
    console.error("Submit error:", error.message);
    res.status(500).json({ detail: "Server error." });
  }
});


module.exports = router;