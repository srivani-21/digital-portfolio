const mongoose = require("mongoose");

// ── Sub-schemas ───────────────────────────────────────────────────────────────

const PersonalInfoSchema = new mongoose.Schema({
  bio:      { type: String, default: "" },
  location: { type: String, default: "" },
  github:   { type: String, default: "" },
  linkedin: { type: String, default: "" },
  website:  { type: String, default: "" },
}, { _id: false });

const SkillSchema = new mongoose.Schema({
  name:  { type: String, required: true },
  level: {
    type:    String,
    enum:    ["Beginner", "Intermediate", "Advanced", "Expert"],
    default: "Intermediate",
  },
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, default: "" },
  tech:        { type: String, default: "" },   // comma-separated
  liveUrl:     { type: String, default: "" },
  githubUrl:   { type: String, default: "" },
}, { _id: false });

const AchievementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year:  { type: String, default: "" },
}, { _id: false });

const ExperienceSchema = new mongoose.Schema({
  company:     { type: String, required: true },
  role:        { type: String, required: true },
  duration:    { type: String, default: "" },
  description: { type: String, default: "" },
}, { _id: false });

// ── Main Portfolio Schema ─────────────────────────────────────────────────────

const PortfolioSchema = new mongoose.Schema(
  {
    userId: {
      type:     mongoose.Schema.Types.ObjectId,
      ref:      "User",
      required: true,
      unique:   true,   // one portfolio per user
    },
    userName:  { type: String, required: true },
    userEmail: { type: String, required: true },

    personalInfo: { type: PersonalInfoSchema, default: () => ({}) },
    skills:       { type: [SkillSchema],       default: [] },
    projects:     { type: [ProjectSchema],     default: [] },
    achievements: { type: [AchievementSchema], default: [] },
    experience:   { type: [ExperienceSchema],  default: [] },

    status: {
      type:    String,
      enum:    ["draft", "pending", "approved", "rejected"],
      default: "draft",
    },
    reject_reason: { type: String, default: null },
    submittedAt:   { type: Date,   default: null },
    reviewedAt:    { type: Date,   default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Portfolio", PortfolioSchema);