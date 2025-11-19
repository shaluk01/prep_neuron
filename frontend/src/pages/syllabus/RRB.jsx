import React from "react";
import "./Syllabus.css";

export default function RRB() {
  const syllabus = [
    "General Awareness",
    "Mathematics",
    "General Intelligence & Reasoning"
  ];

  return (
    <div className="syllabus-container">
      <h1 className="syllabus-title">RRB Exam Syllabus</h1>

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
