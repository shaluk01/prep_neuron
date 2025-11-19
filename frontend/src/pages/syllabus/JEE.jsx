import React from "react";
import "./Syllabus.css";

export default function JEE() {
  const syllabus = [
    "Physics",
    "Chemistry",
    "Mathematics"
  ];

  return (
    <div className="syllabus-container">
      <h1 className="syllabus-title">JEE Exam Syllabus</h1>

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
