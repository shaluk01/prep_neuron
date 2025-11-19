const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const fs = require("fs");
const csvParser = require("csv-parser");
const http = require("http");
const path = require("path");
const axios = require("axios");
require("dotenv").config();

// MODELS
const Conversation = require("./models/Conversation");

const JWT_SECRET = process.env.JWT_SECRET || "default_secret";
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

const app = express();
const PORT = process.env.PORT || 5000;

// Create HTTP server for socket.io
const server = http.createServer(app);

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/analytics", require("./routes/analytics"));
console.log("✔ Analytics & Auth routes loaded");

// ------------------------------------------
//  CONNECT MONGO
// ------------------------------------------
(async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/gateforce", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✔ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err);
  }
})();

// ------------------------------------------
//  LOAD CSV QUESTIONS
// ------------------------------------------
function loadQuestions(subject) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(__dirname, "questions", `${subject}.csv`);

    if (!fs.existsSync(filePath)) {
      console.error("❌ CSV missing:", filePath);
      return reject("CSV not found");
    }

    const list = [];

    fs.createReadStream(filePath)
      .pipe(csvParser())
      .on("data", (row) => list.push(row))
      .on("end", () => resolve(list))
      .on("error", reject);
  });
}

// ------------------------------------------
//  GET QUESTION API
// ------------------------------------------
app.get("/get-question", async (req, res) => {
  try {
    const { subject, index = 0 } = req.query;

    const questions = await loadQuestions(subject);

    if (index >= questions.length) {
      return res.json({ message: "No more questions available" });
    }

    const q = questions[index];

    res.json({
      question: (q["Question"] || "").trim(),
      options: {
        A: (q["Option A"] || "").trim(),
        B: (q["Option B"] || "").trim(),
        C: (q["Option C"] || "").trim(),
        D: (q["Option D"] || "").trim(),
      },
      correct_answer: (q["Correct Answer"] || "").trim(),
      explanation: (q["Explanation"] || "").trim(),
    });
  } catch (err) {
    console.error("❌ Error loading question:", err);
    res.status(500).json({ error: "Error loading questions" });
  }
});

// ------------------------------------------
//  SUBMIT ANSWER API — FIXED
// ------------------------------------------
app.post("/submit-answer", async (req, res) => {
  try {
    const { subject, index, user_answer } = req.body;

    const questions = await loadQuestions(subject);

    if (index >= questions.length) {
      return res.json({ message: "Invalid question index" });
    }

    const q = questions[index];

    const correct = (q["Correct Answer"] || "").trim().toUpperCase();
    const user = (user_answer || "").trim().toUpperCase();

    const isCorrect = user === correct;

    res.json({
      is_correct: isCorrect,
      correct_answer: correct,
      explanation: (q["Explanation"] || "").trim(),
    });
  } catch (err) {
    console.error("❌ Submit-answer error:", err);
    res.status(500).json({ error: "Error checking answer" });
  }
});

// ===============================================================
//  SOCKET.IO — REAL TIME CHATBOT WITH CONTEXT MEMORY
// ===============================================================
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");

const io = new Server(server, {
  cors: { origin: "*" },
});

// Verify JWT
function verifyToken(token) {
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

io.on("connection", async (socket) => {
  console.log("🔥 Socket Connected:", socket.id);

  const token = socket.handshake.auth?.token;
  const user = verifyToken(token);

  if (!user) {
    console.log("❌ Unauthorized socket — Missing or Invalid Token");
    return socket.disconnect();
  }

  const userId = user.id;

  // Fetch or create conversation
  let conversation = await Conversation.findOne({ userId });

  if (!conversation) {
    conversation = new Conversation({ userId, messages: [] });
    await conversation.save();
  }

  // Send conversation history
  socket.emit("history", conversation.messages);

  // On user message
  socket.on("user_message", async ({ text, lastQuestion }) => {
    conversation.messages.push({ role: "user", text });
    await conversation.save();

    socket.emit("bot_typing");

    // Build prompt context
    const context = [
      { role: "system", content: "You are an expert competitive exam mentor. Provide correct answers & explanations." },
    ];

    if (lastQuestion) {
      context.push({
        role: "system",
        content: `The user is asking about this exam question: ${lastQuestion}`,
      });
    }

    // Add last 10 messages
    conversation.messages.slice(-10).forEach((m) => {
      context.push({
        role: m.role === "user" ? "user" : "assistant",
        content: m.text,
      });
    });

    try {
      const response = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "mistralai/mistral-7b-instruct:free",
          messages: context,
        },
        {
          headers: {
            Authorization: `Bearer ${OPENROUTER_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const reply = response.data.choices[0].message.content;

      conversation.messages.push({ role: "bot", text: reply });
      await conversation.save();

      socket.emit("bot_message", reply);
    } catch (err) {
      console.error("❌ Chatbot API error:", err.message);
      socket.emit("bot_message", "⚠️ AI system is busy. Try again later.");
    }
  });
});

// ------------------------------------------
//  START SERVER
// ------------------------------------------
server.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
