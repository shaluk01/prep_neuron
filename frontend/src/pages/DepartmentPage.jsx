import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const DepartmentPage = () => {
  const { deptCode } = useParams();
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/get-question?subject=${deptCode}&index=0`)
      .then((res) => {
        setQuestion(res.data);
      })
      .catch((err) => {
        console.error("Error loading question:", err);
      });
  }, [deptCode]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>{deptCode} - Previous Year Questions</h1>

      {!question ? (
        <p>Loading question...</p>
      ) : (
        <div>
          <h2>Q: {question.question}</h2>

          <ul>
            <li>A: {question.options.A}</li>
            <li>B: {question.options.B}</li>
            <li>C: {question.options.C}</li>
            <li>D: {question.options.D}</li>
          </ul>

          <p>
            <strong>Correct Answer:</strong> {question.correct_answer}
          </p>
          <p>
            <strong>Explanation:</strong> {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};

export default DepartmentPage;
