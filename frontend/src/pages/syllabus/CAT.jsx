import React from "react";
import "./Syllabus.css";

export default function CAT() {
  const syllabus = [
    "Quantitative Ability",
    "Logical Reasoning",
    "Data Interpretation",
    "Verbal Ability",
    "Reading Comprehension"
  ];

  return (
    <div className="syllabus-container">
      <h1 className="syllabus-title">CAT Exam Syllabus</h1>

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
