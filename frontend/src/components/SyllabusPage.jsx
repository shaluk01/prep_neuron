import React from "react";
import examContent from "../data/examContent";
import "./syllabus.css";

export default function SyllabusPage({ examKey }) {
  const data = examContent[examKey];

  if (!data) {
    return <h2 style={{ padding: 40, textAlign: "center" }}>Invalid Exam</h2>;
  }

  return (
    <div className="syllabus-container">
      <h1 className="syllabus-title">{data.title}</h1>

      <h2 className="section-header">Syllabus Topics</h2>
      <div className="syllabus-grid">
        {data.syllabus.map((topic, i) => (
          <div key={i} className="syllabus-card">{topic}</div>
        ))}
      </div>

      <h2 className="section-header">Notes</h2>
      <a className="notes-btn" href={data.notes} target="_blank">Download Notes (PDF)</a>

      <h2 className="section-header">YouTube References</h2>
      <div className="youtube-list">
        {data.youtube.map((yt, i) => (
          <a key={i} href={yt.link} target="_blank" className="youtube-link">
            ► {yt.label}
          </a>
        ))}
      </div>

      <h2 className="section-header">Quick Mock Test</h2>
      <a className="mock-btn" href={data.mockLink}>Start Quick Mock</a>
    </div>
  );
}
