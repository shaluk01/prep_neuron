// src/pages/TestPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

export default function TestPage() {
  const [params] = useSearchParams();
  const exam = params.get("exam") || "GATE";
  const [index, setIndex] = useState(0);
  const [q, setQ] = useState(null);
  const [selected, setSelected] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function load() {
      try {
        // Uses your backend /get-question?subject=XXX&index=0
        const res = await axios.get(`http://localhost:5000/get-question?subject=${exam}&index=${index}`);
        setQ(res.data);
      } catch (err) {
        console.error(err);
        setQ(null);
      }
    }
    load();
  }, [exam, index]);

  const submit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/submit-answer", {
        subject: exam, index, user_answer: selected
      });
      alert(res.data.is_correct ? "Correct!" : `Wrong. Correct: ${res.data.correct_answer}`);
      setIndex(idx => idx + 1);
      setSelected("");
    } catch (err) {
      alert("Error submitting answer");
    }
  };

  if (!q) return <div style={{padding:20}}>Loading question...</div>;

  return (
    <div style={{padding:20}}>
      <h2>{exam} - Question {index+1}</h2>
      <p style={{fontWeight:600}}>{q.question}</p>
      <div>
        {Object.entries(q.options).map(([k,v]) => (
          <div key={k}>
            <label>
              <input type="radio" name="opt" value={k} checked={selected===k} onChange={() => setSelected(k)} />
              {k}. {v}
            </label>
          </div>
        ))}
      </div>
      <div style={{marginTop:15}}>
        <button onClick={submit} disabled={!selected}>Submit</button>
      </div>
    </div>
  );
}
