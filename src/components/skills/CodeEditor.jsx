import React, { useState, useEffect, useRef } from "react";
import { playSound } from "../AudioSystem";

export default function CodeEditor() {
  const [step, setStep] = useState("boot"); // boot, error, waiting_doc, diagnosing, waiting_fix, success
  const [logs, setLogs] = useState([
    "> Initializing Astro environment...",
    "> Loading modules...",
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    if (step === "boot") {
      setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          "✖ ERROR: Dependency conflict detected.",
          "✖ VULNERABILITY: High severity in 'vite-plugin-utils'",
          "⚠ HINT: System unstable. Run diagnostic tool.",
        ]);
        setStep("waiting_doc");
        playSound("error");
      }, 1500);
    }
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [step]);

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      playSound("click");
      const cmd = input.trim();
      setLogs((prev) => [...prev, `user@dev:~/project$ ${cmd}`]);
      setInput("");

      if (step === "waiting_doc") {
        if (cmd === "npm doctor") {
          setStep("diagnosing");
          setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              "> Running checks...",
              "✔ Check: Node.js version (v18.17.0)",
              "✖ Check: dependencies",
              "found 4 vulnerabilities (2 high, 2 critical)",
              "> SUGGESTION: Run 'npm audit fix --force' to resolve.",
            ]);
            setStep("waiting_fix");
            playSound("hover");
          }, 800);
        } else {
          setLogs((prev) => [
            ...prev,
            "Command not recognized. Try 'npm doctor'.",
          ]);
        }
      } else if (step === "waiting_fix") {
        if (cmd === "npm audit fix --force") {
          setStep("fixing");
          setTimeout(() => {
            setLogs((prev) => [
              ...prev,
              "> Installing updates...",
              "> Removed 4 issues.",
              "> Rebuilding Astro...",
              "🚀 ASTRO PROJECT DEPLOYED SUCCESSFULLY.",
            ]);
            setStep("success");
            playSound("hover");
          }, 1000);
        } else {
          setLogs((prev) => [
            ...prev,
            "Incorrect fix. Try 'npm audit fix --force'.",
          ]);
        }
      }
    }
  };

  return (
    <div
      style={{
        height: "100%",
        background: "#1e1e1e",
        color: "#d4d4d4",
        fontFamily: "Consolas, monospace",
        fontSize: "0.85rem",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          background: "#252526",
          padding: "5px 10px",
          fontSize: "0.75rem",
          display: "flex",
          gap: "10px",
          borderBottom: "1px solid #333",
        }}
      >
        <span style={{ color: "#fff" }}>TERMINAL</span>
        <span style={{ color: "#aaa" }}>PROBLEMS</span>
        <span style={{ color: "#aaa" }}>OUTPUT</span>
      </div>

      <div style={{ flex: 1, padding: "15px", overflowY: "auto" }}>
        {logs.map((l, i) => (
          <div
            key={i}
            style={{
              marginBottom: "4px",
              color:
                l.includes("ERROR") || l.includes("✖")
                  ? "#f48771"
                  : l.includes("SUGGESTION") || l.includes("⚠")
                  ? "#cca700"
                  : l.includes("SUCCESS") || l.includes("🚀")
                  ? "#89d185"
                  : "#ccc",
            }}
          >
            {l}
          </div>
        ))}

        {step !== "boot" &&
          step !== "diagnosing" &&
          step !== "fixing" &&
          step !== "success" && (
            <div style={{ display: "flex", alignItems: "center" }}>
              <span style={{ color: "#569cd6", marginRight: "8px" }}>
                user@dev:~/project$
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
          )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
