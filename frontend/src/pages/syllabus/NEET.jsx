import React from "react";
import { useNavigate } from "react-router-dom";
import "./syllabus.css";

export default function NEETPage() {
  const navigate = useNavigate();

  return (
    <div className="syllabus-container">

      <h1 className="exam-heading">
        NEET (National Eligibility Entrance Test)
      </h1>

      {/* ================= GRID SECTION =================== */}
      <div className="syllabus-grid">

        {/* -------- Syllabus Box -------- */}
        <div className="syllabus-card">
          <h2>Syllabus Topics</h2>
          <ul>
            <li>Biology: Genetics & Evolution</li>
            <li>Human Physiology</li>
            <li>Plant Physiology</li>
            <li>Ecology & Environment</li>
            <li>Chemistry: Organic, Inorganic, Physical</li>
            <li>Physics: Mechanics, Thermodynamics, Optics</li>
          </ul>
        </div>

        {/* -------- Notes Box -------- */}
        <div className="syllabus-card">
          <h2>Notes</h2>
          <a href="/notes/NEET_Notes.pdf" className="btn-link" download>
            📘 Download Notes (PDF)
          </a>
        </div>

        {/* -------- YouTube Box -------- */}
        <div className="syllabus-card">
          <h2>YouTube References</h2>
          <a
            href="https://www.youtube.com/watch?v=sDuDPbWn14o"
            target="_blank"
            className="yt-link"
          >
            ▶ NEET Biology Crash Course
          </a>

          <a
            href="https://www.youtube.com/watch?v=Be9G3jfJ5W8"
            target="_blank"
            className="yt-link"
          >
            ▶ NEET Physics Key Concepts
          </a>
        </div>

        {/* -------- Mock Test Box -------- */}
        <div className="syllabus-card">
          <h2>Quick Mock Test</h2>
          <button
            className="mock-btn"
            onClick={() => navigate("/mock/neet")}
          >
            Start Mock Test
          </button>
        </div>
      </div>
    </div>
  );
}
