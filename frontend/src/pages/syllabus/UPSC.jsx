import React from "react";
import "./Syllabus.css";

export default function UPSC() {
  const syllabus = [
    "GS1 (History, Geography, Society)",
    "GS2 (Polity, Governance, IR)",
    "GS3 (Economy, Science, Environment)",
    "GS4 (Ethics)",
    "Optional Subject",
    "Essay Paper"
  ];

  return (
    <div className="syllabus-container">
      <h1 className="syllabus-title">UPSC Civil Services Syllabus</h1>

      <div className="syllabus-grid">
        {syllabus.map((item, index) => (
          <div key={index} className="syllabus-card">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
