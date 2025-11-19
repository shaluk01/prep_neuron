import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "../mock/NEETMockTest.css";
import { useNavigate } from "react-router-dom";

export default function NEETMockTest() {
  const exam = "neet";
  const totalQuestions = 200;
  const TIME_MINUTES = 30;
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [selected, setSelected] = useState("");
  const [answers, setAnswers] = useState(Array(totalQuestions).fill(null));
  const [loadedAnswers, setLoadedAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_MINUTES * 60);

  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      clearInterval(timerRef.current);
      handleFinish();
    }
  }, [timeLeft]);

  useEffect(() => {
    async function loadQ(i) {
      if (loadedAnswers[i]) {
        setQuestion(loadedAnswers[i]);
        setSelected(answers[i] || "");
        return;
      }

      try {
        const res = await axios.get(
          `http://localhost:5000/get-question?subject=${exam}&index=${i}`
        );

        const q = res.data;

        q.correct_answer = (q.correct_answer || "").trim(); // FIX
        Object.keys(q.options || {}).forEach((k) => {
          if (typeof q.options[k] === "string") {
            q.options[k] = q.options[k].trim(); // trim options
          }
        });

        setQuestion(q);
        setLoadedAnswers((prev) => ({ ...prev, [i]: q }));
        setSelected(answers[i] || "");
      } catch (err) {
        console.error("Error loading question:", err);
        setQuestion(null);
      }
    }

    loadQ(index);
  }, [index, exam, answers, loadedAnswers]);

  const chooseOption = (opt) => {
    setSelected(opt);
    setAnswers((prev) => {
      const copy = [...prev];
      copy[index] = opt;
      return copy;
    });
  };

  const handleNext = () => {
    if (index < totalQuestions - 1) setIndex(index + 1);
  };

  const handlePrev = () => {
    if (index > 0) setIndex(index - 1);
  };

  const handleFinish = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    let score = 0;

    for (let i = 0; i < totalQuestions; i++) {
      const sel = answers[i];
      const q = loadedAnswers[i];

      if (sel && q) {
        if (sel.trim().toUpperCase() === q.correct_answer.trim().toUpperCase()) {
          score++;
        }
      }
    }

    const minutesTaken = (TIME_MINUTES * 60 - timeLeft) / 60;

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/analytics/submit",
        {
          exam,
          score,
          totalQuestions,
          timeTakenMinutes: Math.round(minutesTaken),
        },
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );
    } catch (err) {
      console.warn("Analytics save failed:", err);
    }

    setIsSubmitting(false);
    navigate("/analysis");
  };

  if (!question)
    return (
      <div className="test-container">
        <div className="question-box">Loading question...</div>
      </div>
    );

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="test-container">
      <div className="test-header">
        <div>
          NEET Mock Test — Q {index + 1} / {totalQuestions}
        </div>
        <div className="timer">
          Time left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </div>
      </div>

      <div className="question-box">
        <div className="question-text">{question.question}</div>

        <div className="options">
          {Object.entries(question.options || {}).map(([k, v]) => (
            <div
              key={k}
              className={`option ${selected === k ? "selected" : ""}`}
              onClick={() => chooseOption(k)}
            >
              <strong>{k}.</strong> {v}
            </div>
          ))}
        </div>

        <div className="controls">
          <button className="submit-btn" onClick={handlePrev} disabled={index === 0}>
            Previous
          </button>
          <button className="submit-btn" onClick={handleNext}>
            Next
          </button>
          <button className="submit-btn" onClick={handleFinish}>
            Finish Test
          </button>
        </div>
      </div>
    </div>
  );
}
