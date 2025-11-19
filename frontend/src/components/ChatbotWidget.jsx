import React, { useEffect, useRef, useState } from "react";
import io from "socket.io-client";
import "./ChatbotWidget.css";

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! How can I help you today?" }
  ]);
  const [text, setText] = useState("");
  const socketRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    // ⛔ Do NOT initialize socket if user is not logged in
    if (!token) {
      console.warn("❌ No token found — chatbot disabled until login");
      return;
    }

    // ✅ Connect ONLY after valid login
    const socket = io("http://localhost:5000", {
      auth: { token: token }
    });

    socketRef.current = socket;

    // Connected successfully
    socket.on("connect", () => {
      console.log("🔥 Chatbot Connected:", socket.id);
    });

    // Load conversation history
    socket.on("history", (history) => {
      const formatted = history.map(msg => ({
        from: msg.role === "user" ? "user" : "bot",
        text: msg.text
      }));
      setMessages((prev) => [...formatted, ...prev]);
    });

    // Show typing animation
    socket.on("bot_typing", () => {
      setMessages((prev) => [
        ...prev.filter(msg => msg.temp !== "typing"),
        { from: "bot", text: "Typing...", temp: "typing" }
      ]);
    });

    // Bot final reply
    socket.on("bot_message", (reply) => {
      setMessages((prev) => [
        ...prev.filter(msg => msg.temp !== "typing"),
        { from: "bot", text: reply }
      ]);
    });

    // Disconnected
    socket.on("disconnect", () => {
      console.log("⚠ Chatbot disconnected");
    });

    return () => socket.disconnect();
  }, []); // Runs ONCE after login

  const sendMessage = () => {
    if (!text.trim()) return;

    const msg = text.trim();

    // Add user message to chat
    setMessages((prev) => [...prev, { from: "user", text: msg }]);
    setText("");

    const lastQuestion = window.__LAST_QUESTION_TEXT || null;

    // Emit message to backend
    if (socketRef.current) {
      socketRef.current.emit("user_message", { text: msg, lastQuestion });
    }
  };

  return (
    <div className={`chatwidget ${open ? "open" : ""}`}>
      <div className="chat-toggle" onClick={() => setOpen(!open)}>
        {open ? "✕" : "Chat"}
      </div>

      {open && (
        <div className="chat-panel">
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.from}`}>
                <div className="msg-text">{m.text}</div>
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask anything..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
