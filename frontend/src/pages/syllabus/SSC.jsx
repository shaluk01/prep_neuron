import React from "react";
import "./Syllabus.css";

export default function SSC() {
  const syllabus = [
    "General Intelligence & Reasoning",
    "Quantitative Aptitude",
    "General Awareness",
    "English Comprehension"
  ];

  return (
    <div className="syllabus-container">
      <h1 className="syllabus-title">SSC Exam Syllabus</h1>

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
