const mongoose = require("mongoose");
const { Schema } = mongoose;

const StudySessionSchema = new Schema({
  startAt: { type: Date, required: true },
  endAt: { type: Date, required: true },
  durationMinutes: { type: Number, required: true }, // derived
  subject: { type: String },
  notes: { type: String },
});

const TestResultSchema = new Schema({
  userId: { type: String, required: true, index: true },
  exam: { type: String, required: true },         // e.g. "GATE CS", "NEET"
  score: { type: Number, required: true },        // 0-100
  totalQuestions: { type: Number },
  correct: { type: Number },
  incorrect: { type: Number },
  timeTakenMinutes: { type: Number },             // duration in minutes
  topics: [String],                               // topics covered in the test
  createdAt: { type: Date, default: Date.now }
});

module.exports = {
  TestResult: mongoose.model("TestResult", TestResultSchema),
  // store study sessions separately or embedded in user profile; here we create a model
  StudySession: mongoose.model("StudySession", StudySessionSchema)
};
