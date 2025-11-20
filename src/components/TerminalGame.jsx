import React, { useState, useRef, useEffect } from "react";
import { playSound } from "./AudioSystem";

export default function TerminalGame() {
  const [history, setHistory] = useState([
    "FÉNIX SECURITY SHELL v1.0.5",
    "Misión: Acceder al Kernel.",
    "Escribe 'help' para comenzar.",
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
      let response = "";

      if (cmd === "help")
        response = "Comandos disponibles: [scan] [hack <target>] [clear]";
      else if (cmd === "scan")
        response = "Objetivos encontrados: [FIREWALL] [DATABASE] [KERNEL]";
      else if (cmd.startsWith("hack ")) {
        const target = cmd.split(" ")[1];
        if (target === "firewall")
          response = ">> HACKEANDO FIREWALL... ÉXITO (20%)";
        else if (target === "database")
          response = ">> HACKEANDO DATABASE... ÉXITO (60%)";
        else if (target === "kernel")
          response = ">> ACCESO TOTAL CONCEDIDO. BIENVENIDO ADMIN.";
        else response = `Error: Objetivo '${target}' desconocido.`;
      } else if (cmd === "clear") {
        setHistory([]);
        setInput("");
        return;
      } else response = `Comando '${cmd}' no reconocido.`;

      setHistory([...history, `user@fenix:~$ ${input}`, response]);
      setInput("");
    }
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000",
        color: "#0f0",
        fontFamily: "monospace",
        padding: "20px",
        overflowY: "auto",
        borderRadius: "10px",
        border: "1px solid #333",
      }}
    >
      {history.map((line, i) => (
        <div key={i} style={{ marginBottom: "5px" }}>
          {line}
        </div>
      ))}
      <div style={{ display: "flex" }}>
        <span style={{ marginRight: "10px" }}>user@fenix:~$</span>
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
            fontFamily: "monospace",
          }}
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
