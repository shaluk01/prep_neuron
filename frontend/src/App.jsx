import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Exams from "./pages/exam";
import Home from "./pages/Home";
import DepartmentPage from "./pages/DepartmentPage";
import TestAnalysis from "./pages/TestAnalysis";
import TestPage from "./pages/TestPage";

import SyllabusPage from "./components/SyllabusPage";
import ChatbotWidget from "./components/ChatbotWidget";

import NEETMockTest from "./pages/mock/NEETMockTest";

export default function App() {
  return (
    <>
      <ChatbotWidget />

      <Routes>

        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Exams */}
        <Route path="/exams" element={<Exams />} />

        {/* Gate */}
        <Route path="/gate" element={<Home />} />
        <Route path="/gate/:deptCode" element={<DepartmentPage />} />

        {/* Syllabus Dynamic */}
        <Route path="/exam/neet" element={<SyllabusPage examKey="NEET" />} />
        <Route path="/exam/jee" element={<SyllabusPage examKey="JEE" />} />
        <Route path="/exam/rrb" element={<SyllabusPage examKey="RRB" />} />
        <Route path="/exam/ssc" element={<SyllabusPage examKey="SSC" />} />
        <Route path="/exam/upsc" element={<SyllabusPage examKey="UPSC" />} />
        <Route path="/exam/cat" element={<SyllabusPage examKey="CAT" />} />
        <Route path="/exam/tnpsc" element={<SyllabusPage examKey="TNPSC" />} />

        {/* Mock Tests */}
        <Route path="/exam/neet/mock-test" element={<NEETMockTest />} />

        {/* Test Page + Analytics */}
        <Route path="/test" element={<TestPage />} />
        <Route path="/analysis" element={<TestAnalysis />} />

      </Routes>
    </>
  );
}
