import React from "react";
import { Link } from "react-router-dom";
import "./exam.css";

export default function Exams() {
  const exams = [
    { name: "GATE", link: "/gate" },
    { name: "NEET", link: "/exam/neet" },
    { name: "JEE", link: "/exam/jee" },
    { name: "RRB", link: "/exam/rrb" },
    { name: "SSC", link: "/exam/ssc" },
    { name: "UPSC", link: "/exam/upsc" },
    { name: "CAT", link: "/exam/cat" },
    { name: "TNPSC", link: "/exam/tnpsc" }
  ];

  return (
    <div className="exam-container">

      {/* 🔥 Test Results Button (Different UI, not part of grid) */}
      <Link to="/analysis" className="test-results-btn">
        Test Results
      </Link>

      <h1 className="exam-title">Choose Your Competitive Exam</h1>

      <div className="exam-grid">
        {exams.map((exam) => (
          <Link key={exam.name} to={exam.link} className="exam-card">
            {exam.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
