const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Analytics = require("../models/Analytics"); // you must create this model

const JWT_SECRET = process.env.JWT_SECRET || "default_secret";

// Middleware: verify JWT
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

// GET SUMMARY
router.get("/summary", auth, async (req, res) => {
  const uid = req.user.id;

  const data = await Analytics.find({ userId: uid }).sort({ createdAt: -1 });

  if (!data.length) {
    return res.json({
      summary: {
        avgScore: 0,
        testsTaken: 0,
        avgTimeMinutes: 0,
        recent: [],
        subjectAverages: {}
      }
    });
  }

  const avgScore = Math.round(data.reduce((a, b) => a + b.score, 0) / data.length);
  const avgTime = Math.round(data.reduce((a, b) => a + b.timeTakenMinutes, 0) / data.length);

  // Recent 5 tests
  const recent = data.slice(0, 5);

  // Subject Averages
  const subjectAverages = {};
  data.forEach(t => {
    if (!subjectAverages[t.subject]) subjectAverages[t.subject] = [];
    subjectAverages[t.subject].push(t.score);
  });

  const subjectFinal = {};
  Object.keys(subjectAverages).forEach(k => {
    const arr = subjectAverages[k];
    subjectFinal[k] = Math.round(arr.reduce((a,b)=>a+b,0) / arr.length);
  });

  res.json({
    summary: {
      avgScore,
      testsTaken: data.length,
      avgTimeMinutes: avgTime,
      recent,
      subjectAverages: subjectFinal
    }
  });
});

// GET HISTORY LIST
router.get("/history", auth, async (req, res) => {
  const uid = req.user.id;
  const history = await Analytics.find({ userId: uid }).sort({ createdAt: -1 });
  res.json({ history });
});

module.exports = router;
