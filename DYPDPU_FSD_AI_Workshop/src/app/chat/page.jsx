"use client";

import { useState, useRef, useEffect } from "react";
import { askGemini } from "./actions";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const handleSubmit = async () => {
    if (!input.trim()) return;

    const userText = input;

    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setInput("");
    setLoading(true);

    const answer = await askGemini(userText);

    setMessages((prev) => [...prev, { role: "ai", text: answer }]);
    setLoading(false);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="jarvis-bg min-h-screen flex items-center justify-center p-6">
      
      {/* Main HUD Container */}
      <div className="w-full max-w-4xl h-[90vh] flex flex-col
      rounded-3xl hud-panel overflow-hidden">

        {/* Header */}
        <div className="hud-header">
          <h1 className="jarvis-title">
            JARVIS AI
          </h1>
          <div className="status">
            ● ONLINE
          </div>
        </div>

        {/* Chat */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {messages.length === 0 && (
            <div className="text-center text-cyan-300/70 mt-32 animate-fadeIn">
              Good evening. How may I assist you today?
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex animate-rise ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`chat-bubble ${
                  msg.role === "user"
                    ? "user-bubble"
                    : "ai-bubble"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="ai-bubble typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="hud-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Speak naturally..."
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="jarvis-input"
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="jarvis-button"
          >
            SEND
          </button>
        </div>
      </div>
    </div>
  );
}
