import React, { useState, useEffect, useRef } from "react";
import { playSound } from "../AudioSystem";

export default function TerminalApp() {
  const [history, setHistory] = useState([
    "LIZ-AI KERNEL [v5.4.0-fenix]",
    "Unauthorized access detected.",
    "Identify yourself. Type 'auth' to start.",
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      playSound("click");
      const cmd = input.trim().toLowerCase();
      let response = [];

      if (cmd === "help") {
        response = [
          "Available commands:",
          "> auth",
          "> status",
          "> clear",
          "> fenix",
        ];
      } else if (cmd === "auth") {
        response = [
          "> Verifying biometric data...",
          "> ACCESS GRANTED: Abraham-Admin",
          "> Welcome back, Commander.",
        ];
      } else if (cmd === "fenix") {
        response = [
          "🦅 INITIATING PROTOCOL FÉNIX...",
          "██████████ 100%",
          "System Override: COMPLETE.",
          "You have full control.",
        ];
      } else if (cmd === "status") {
        response = [
          "System: STABLE",
          "Threat Level: LOW",
          "Coffee Level: CRITICAL",
        ];
      } else if (cmd === "clear") {
        setHistory([]);
        setInput("");
        return;
      } else {
        response = [`Command '${cmd}' not found. Try 'help'.`];
      }

      setHistory((prev) => [...prev, `admin@fenix:~$ ${input}`, ...response]);
      setInput("");
    }
  };

  return (
    <div
      style={{
        height: "100%",
        fontFamily: "Fira Code, monospace",
        fontSize: "0.85rem",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          background: "#111",
          padding: "5px 10px",
          color: "#555",
          fontSize: "0.7rem",
          borderBottom: "1px solid #333",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>BASH TERMINAL (tty1)</span>
        <div style={{ display: "flex", gap: "5px" }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#ff5f56",
            }}
          ></div>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#ffbd2e",
            }}
          ></div>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#27c93f",
            }}
          ></div>
        </div>
      </div>
      <div
        style={{ flex: 1, padding: "15px", overflowY: "auto", color: "#0f0" }}
      >
        {history.map((line, i) => (
          <div key={i} style={{ marginBottom: "4px", opacity: 0.9 }}>
            {line}
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "center" }}>
          <span style={{ color: "#bc13fe", marginRight: "8px" }}>
            admin@fenix:~$
          </span>
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            style={{
              background: "transparent",
              border: "none",
              color: "#fff",
              flex: 1,
              outline: "none",
              fontFamily: "inherit",
            }}
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
