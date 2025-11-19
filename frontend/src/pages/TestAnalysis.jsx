import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line, Bar } from "react-chartjs-2";
import "chart.js/auto";
import "./TestAnalysis.css";

export default function TestAnalysis() {
  const [summary, setSummary] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem("token");

        const s = await axios.get(
          "http://localhost:5000/api/analytics/summary",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const h = await axios.get(
          "http://localhost:5000/api/analytics/history",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setSummary(s.data.summary);
        setHistory(h.data.history || []);
      } catch (err) {
        console.error("Error loading analytics", err);
      }
    }
    load();
  }, []);

  if (!summary) return <div style={{ padding: 40 }}>Loading...</div>;

  const performanceTrend = {
    labels: summary.recent.map(r => new Date(r.date).toLocaleDateString()),
    datasets: [{ label: "Performance (%)", data: summary.recent.map(r => r.score), borderWidth: 3 }]
  };

  const subjectLabels = Object.keys(summary.subjectAverages);
  const subjectData = subjectLabels.map(k => summary.subjectAverages[k]);

  const subjectWeakness = {
    labels: subjectLabels,
    datasets: [{ label: "Avg Score", data: subjectData }]
  };

  return (
    <div className="analysis-container">
      <h1 className="analysis-title">Your Test Performance Analysis</h1>

      <div className="stats-grid">
        <div className="stat-card"><h2>{summary.avgScore}%</h2><p>Average Score</p></div>
        <div className="stat-card"><h2>{summary.testsTaken}</h2><p>Tests Taken</p></div>
        <div className="stat-card"><h2>{Math.round(summary.avgTimeMinutes)} mins</h2><p>Average Time</p></div>
        <div className="stat-card"><h2>—</h2><p>Total Study Time</p></div>
      </div>

      <div className="charts-row">
        <div className="chart-box"><h3>Performance Trend</h3><Line data={performanceTrend} /></div>
        <div className="chart-box"><h3>Subject Averages</h3><Bar data={subjectWeakness} /></div>
      </div>

      <h2 className="section-title">Recent Tests</h2>
      <div className="recent-tests">
        {history.map((test, idx) => (
          <div key={idx} className="test-card">
            <h3>{test.exam}</h3>
            <p>Score: {test.score}%</p>
            <p>Time: {test.timeTakenMinutes} mins</p>
            <p>{new Date(test.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
