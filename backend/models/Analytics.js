const mongoose = require("mongoose");

const AnalyticsSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  exam: String,
  subject: String,
  score: Number,
  timeTakenMinutes: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Analytics", AnalyticsSchema);
