import React from "react";
import { Link } from "react-router-dom";
import { gateDepartments } from "../data/gateDepartments";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to our GATE Portal</h1>

      <div className="department-container">
        {gateDepartments.map((dept) => (
          <Link
            key={dept.code}
            to={`/gate/${dept.code}`}
            className="department-card"
          >
            {dept.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
