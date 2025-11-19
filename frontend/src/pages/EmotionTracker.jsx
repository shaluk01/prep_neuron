import React, { useEffect, useState } from "react";
import axios from "axios";
import "./EmotionTracker.css";

export default function EmotionTracker() {
  // You might fetch this from an API or localStorage
  const [scores, setScores] = useState([60, 65, 70, 68, 75]); // sample historic scores
  const [grade, setGrade] = useState("");
  const [emotion, setEmotion] = useState("");
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    computeAnalytics(scores);
  }, []);

  // Client side analytics (simple)
  function computeAnalytics(historyScores) {
    if (!historyScores || historyScores.length === 0) return;
    // grade (simple)
    const latest = historyScores[historyScores.length - 1];
    const g = scoreToGrade(latest);
    setGrade(g);

    // trend = slope of last N
    const trend = linearTrend(historyScores.slice(-6));
    // volatility = std dev
    const stdev = stdDev(historyScores);
    const emo = mapToEmotion(latest, trend, stdev);
    setEmotion(emo.label);
    setAdvice(emo.advice);
  }

  // helper functions
  function scoreToGrade(score) {
    if (score >= 90) return "A+";
    if (score >= 80) return "A";
    if (score >= 70) return "B+";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    return "D";
  }

  // linear trend using simple slope
  function linearTrend(arr) {
    if (arr.length < 2) return 0;
    const n = arr.length;
    const xMean = (n - 1) / 2;
    const yMean = arr.reduce((a, b) => a + b, 0) / n;
    let num = 0, den = 0;
    for (let i = 0; i < n; i++) {
      num += (i - xMean) * (arr[i] - yMean);
      den += (i - xMean) * (i - xMean);
    }
    return den === 0 ? 0 : num / den;
  }

  function stdDev(arr) {
    if (!arr || arr.length === 0) return 0;
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    const variance = arr.reduce((s, v) => s + (v - mean) ** 2, 0) / arr.length;
    return Math.sqrt(variance);
  }

  function mapToEmotion(latest, trend, volatility) {
    // Basic rules:
    // high score & positive trend -> confident
    // improving (trend > small) but low score -> motivated / curious
    // declining trend -> anxious or frustrated depending on volatility
    // high volatility -> confused or unstable
    if (latest >= 85 && trend > 0.5) {
      return { label: "Confident", advice: "Keep practicing advanced topics and take timed mocks." };
    }
    if (trend > 0.5) {
      return { label: "Motivated", advice: "You're improving — focus on weak topics and revise frequently." };
    }
    if (trend < -0.5 && volatility > 8) {
      return { label: "Frustrated", advice: "Take a break, review fundamentals, and practice easy quizzes to rebuild confidence." };
    }
    if (trend < -0.2) {
      return { label: "Anxious", advice: "Identify topics causing dips and seek targeted practice." };
    }
    if (volatility > 10) {
      return { label: "Unstable", advice: "Try consistent daily short practice sessions and analyze mistakes." };
    }
    return { label: "Neutral", advice: "Maintain steady practice and mix revision with new questions." };
  }

  // Optionally: send a result to server to persist
  async function submitTestResult(newScore) {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/analytics/submit-result",
        { score: newScore },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // use server saved history
      if (res.data && res.data.history) {
        setScores(res.data.history);
        computeAnalytics(res.data.history);
      }
    } catch (err) {
      console.error("submit error", err);
      alert("Failed to submit result");
    } finally {
      setLoading(false);
    }
  }

  // UI: show mini chart using simple inline SVG (sparkline)
  function renderSparkline(data) {
    const w = 300, h = 60, padding = 4;
    if (!data || data.length === 0) return null;
    const min = Math.min(...data), max = Math.max(...data);
    const range = max - min || 1;
    const step = w / (data.length - 1 || 1);
    const points = data.map((d, i) => {
      const x = i * step;
      const y = h - ((d - min) / range) * (h - padding * 2) - padding;
      return `${x},${y}`;
    }).join(" ");
    return (
      <svg width={w} height={h}>
        <polyline fill="none" stroke="#003087" strokeWidth="3" points={points} />
      </svg>
    );
  }

  return (
    <div className="tracker-container">
      <h1>Performance & Emotion Tracker</h1>

      <div className="tracker-row">
        <div className="tracker-card">
          <h3>Latest Score</h3>
          <div className="big-number">{scores[scores.length - 1]}</div>
          <div className="small">Grade: <strong>{grade}</strong></div>
        </div>

        <div className="tracker-card">
          <h3>Trend</h3>
          {renderSparkline(scores)}
          <div className="small">Slope: {linearTrend(scores.slice(-6)).toFixed(2)}</div>
        </div>

        <div className="tracker-card">
          <h3>Emotion</h3>
          <div className="big-number">{emotion}</div>
          <div className="small">{advice}</div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <label>Submit a new test score:</label>
        <div style={{ marginTop: 8 }}>
          <input id="newScore" type="number" min="0" max="100" placeholder="e.g., 72" />
          <button onClick={() => {
            const v = Number(document.getElementById("newScore").value);
            if (!Number.isFinite(v)) return alert("Enter a number");
            // update locally and optionally submit to server:
            const newHistory = [...scores, v];
            setScores(newHistory);
            computeAnalytics(newHistory);
            submitTestResult(v);
          }}>Submit</button>
        </div>
      </div>
    </div>
  );
}
