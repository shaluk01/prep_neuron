import React from "react";
import "./Syllabus.css";

export default function TNPSC() {
  const syllabus = [
    "General Tamil / General English",
    "General Studies",
    "Aptitude & Mental Ability"
  ];

  return (
    <div className="syllabus-container">
      <h1 className="syllabus-title">TNPSC Exam Syllabus</h1>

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
