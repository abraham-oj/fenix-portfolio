import React, { useState, useRef, useEffect } from "react";
import { playSound } from "./AudioSystem";
import { cvData } from "../data/cvData";

export default function Terminal({ onClose }) {
  const [history, setHistory] = useState([
    "Bienvenido a FÉNIX OS v1.0.4",
    "Usuario: Abraham Ojeda (ADMIN)",
    "Escribe 'help' para ver comandos disponibles.",
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  const scrollToBottom = () =>
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(scrollToBottom, [history]);

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      playSound("click");
      const cmd = input.trim().toLowerCase();
      let response = "";

      switch (cmd) {
        case "help":
          response = "Comandos: [experience] [skills] [contact] [clear] [exit]";
          break;
        case "experience":
          response = cvData.experience
            .map((job) => `> ${job.role} @ ${job.company} (${job.period})`)
            .join("\n");
          break;
        case "skills":
          response = `STACK: ${cvData.skills.join(" // ")}`;
          break;
        case "contact":
          response =
            "Email: abrahamojedap9412@gmail.com \nLinkedIn: linkedin.com/in/zaidojeda";
          break;
        case "clear":
          setHistory([]);
          setInput("");
          return;
        case "exit":
          onClose();
          return;
        default:
          response = `Error: comando '${cmd}' no reconocido.`;
          playSound("error");
      }

      setHistory([...history, `> ${input}`, response]);
      setInput("");
    }
  };

  return (
    <div className="terminal-window">
      <div className="terminal-header">
        <span className="dot red" onClick={onClose}></span>
        <span className="dot yellow"></span>
        <span className="dot green"></span>
        <span className="title">root@fenix-server:~</span>
      </div>
      <div className="terminal-body">
        {history.map((line, i) => (
          <div key={i} className="line">
            {line}
          </div>
        ))}
        <div className="input-line">
          <span className="prompt">$</span>
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}
