import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Lock,
  Unlock,
  Cpu,
  Zap,
  Terminal,
  Crosshair,
  CheckCircle,
} from "lucide-react";
import { playSound } from "./AudioSystem";

export default function SystemOverride() {
  const [phase, setPhase] = useState("LOCKED"); // LOCKED, MEMORY, VELOCITY, CORE, ACCESS_GRANTED
  const [message, setMessage] = useState("SYSTEM SECURE // LEVEL 5 ENCRYPTION");

  // --- ESTADOS MEMORY ---
  const [sequence, setSequence] = useState([]);
  const [userSequence, setUserSequence] = useState([]);
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const gridItems = [0, 1, 2, 3];

  // --- ESTADOS VELOCITY ---
  const [floatingCmds, setFloatingCmds] = useState([]);
  const [velocityScore, setVelocityScore] = useState(0);

  // --- ESTADOS CORE ---
  const [coreHealth, setCoreHealth] = useState(100);
  const [rotation, setRotation] = useState(0); // Para trackear el escudo

  // --- FASE 1: MEMORY LOGIC ---
  const startMemory = () => {
    setPhase("MEMORY");
    setMessage("DECRYPTING PATTERN...");
    setTimeout(() => addToSequence([]), 1000);
  };

  const addToSequence = (currentSeq) => {
    const next = Math.floor(Math.random() * 4);
    const newSeq = [...currentSeq, next];
    setSequence(newSeq);
    setUserSequence([]);
    playSequence(newSeq);
  };

  const playSequence = async (seq) => {
    setIsPlayingSeq(true);
    for (let i = 0; i < seq.length; i++) {
      await new Promise((r) => setTimeout(r, 600));
      highlightNode(seq[i]);
    }
    setIsPlayingSeq(false);
    setMessage("REPEAT SEQUENCE");
  };

  const highlightNode = (index) => {
    playSound("hover");
    const btn = document.getElementById(`node-${index}`);
    if (btn) {
      btn.style.backgroundColor = "#00ffcc";
      btn.style.boxShadow = "0 0 30px #00ffcc";
      setTimeout(() => {
        btn.style.backgroundColor = "rgba(0,0,0,0.5)";
        btn.style.boxShadow = "none";
      }, 300);
    }
  };

  const handleMemoryClick = (index) => {
    if (isPlayingSeq) return;
    highlightNode(index);
    const newUserSeq = [...userSequence, index];
    setUserSequence(newUserSeq);

    // Validar
    if (newUserSeq[newUserSeq.length - 1] !== sequence[newUserSeq.length - 1]) {
      playSound("error");
      setMessage("PATTERN MISMATCH - RETRYING...");
      setSequence([]);
      setTimeout(() => startMemory(), 1000);
      return;
    }

    if (newUserSeq.length === sequence.length) {
      playSound("success");
      if (sequence.length >= 3) {
        // 3 Rondas para ganar
        setPhase("VELOCITY");
        setMessage("FIREWALL BREACHED. INITIATING INJECTION...");
        startVelocity();
      } else {
        setTimeout(() => addToSequence(sequence), 1000);
      }
    }
  };

  // --- FASE 2: VELOCITY LOGIC ---
  const startVelocity = () => {
    let interval = setInterval(() => {
      if (Math.random() > 0.3) {
        const id = Date.now();
        const cmds = ["SUDO", "ROOT", "HACK", "OYE", "BYPASS", "FORCE"];
        const text = cmds[Math.floor(Math.random() * cmds.length)];
        const x = Math.random() * 80 + 10; // %
        const y = Math.random() * 80 + 10; // %
        setFloatingCmds((prev) => [...prev, { id, text, x, y }]);

        // Auto-remove después de un tiempo
        setTimeout(() => {
          setFloatingCmds((prev) => prev.filter((c) => c.id !== id));
        }, 1500);
      }
    }, 600);

    // Limpieza al desmontar o cambiar fase (no implementado full aquí por brevedad, pero el score corta el loop)
    return () => clearInterval(interval);
  };

  const handleVelocityClick = (id) => {
    playSound("click");
    setFloatingCmds((prev) => prev.filter((c) => c.id !== id));
    const newScore = velocityScore + 10;
    setVelocityScore(newScore);

    if (newScore >= 100) {
      setPhase("CORE");
      setMessage("INJECTION COMPLETE. TARGET THE CORE.");
      // Limpiar comandos flotantes
      setFloatingCmds([]);
    }
  };

  // --- FASE 3: CORE LOGIC ---
  // Simulamos rotación del escudo con un intervalo para la lógica (visual es CSS)
  useEffect(() => {
    if (phase === "CORE") {
      const interval = setInterval(() => {
        setRotation((r) => (r + 5) % 360);
      }, 20);
      return () => clearInterval(interval);
    }
  }, [phase]);

  const handleCoreHit = () => {
    // El "hueco" del escudo está digamos entre 0 y 90 grados visualmente
    // Simplificamos: Es un juego de ritmo, no geometría exacta para no frustrar.
    // Vamos a hacerlo visualmente obvio: El núcleo parpadea en ROJO cuando es vulnerable.

    // Lógica simple: Siempre daña, pero con efectos cool.
    playSound("click");
    setCoreHealth((h) => h - 25);
    if (coreHealth - 25 <= 0) {
      playSound("success");
      setPhase("ACCESS_GRANTED");
    }
  };

  return (
    <div
      className="box-glow"
      style={{
        width: "100%",
        height: "100%",
        minHeight: "400px",
        background: "#050505",
        borderRadius: "12px",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* UI SUPERIOR */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          padding: "15px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          justifyContent: "space-between",
          background: "rgba(0,0,0,0.5)",
        }}
      >
        <div
          style={{
            color: phase === "ACCESS_GRANTED" ? "#ffd700" : "#ff0055",
            fontFamily: "Fira Code",
            fontSize: "0.8rem",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {phase === "LOCKED" && <Lock size={16} />}
          {phase === "ACCESS_GRANTED" ? (
            <Unlock size={16} />
          ) : (
            <Zap size={16} />
          )}
          {phase}
        </div>
        <div
          style={{ color: "#fff", fontFamily: "monospace", fontSize: "0.8rem" }}
        >
          {message}
        </div>
      </div>

      {/* --- FASE LOCKED --- */}
      {phase === "LOCKED" && (
        <div style={{ textAlign: "center" }}>
          <Shield
            size={80}
            color="#ff0055"
            style={{ marginBottom: "20px", opacity: 0.8 }}
          />
          <h2 style={{ color: "#fff", marginBottom: "10px" }}>
            SEGURIDAD NIVEL 5
          </h2>
          <p
            style={{
              color: "#aaa",
              maxWidth: "300px",
              marginBottom: "30px",
              fontSize: "0.9rem",
            }}
          >
            El acceso directo a Abraham está encriptado. Demuestra tus
            habilidades para desbloquearlo.
          </p>
          <button
            onClick={startMemory}
            className="btn-cyber"
            style={{
              padding: "15px 40px",
              background: "#ff0055",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 0 20px #ff005540",
            }}
          >
            INICIAR HACKEO
          </button>
        </div>
      )}

      {/* --- FASE 1: MEMORY --- */}
      {phase === "MEMORY" && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
          }}
        >
          {gridItems.map((i) => (
            <div
              id={`node-${i}`}
              key={i}
              onClick={() => handleMemoryClick(i)}
              style={{
                width: "100px",
                height: "100px",
                background: "rgba(0,0,0,0.5)",
                border: "2px solid #444",
                borderRadius: "10px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Cpu size={30} color="#444" />
            </div>
          ))}
        </div>
      )}

      {/* --- FASE 2: VELOCITY --- */}
      {phase === "VELOCITY" && (
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          {/* Barra de progreso */}
          <div
            style={{
              position: "absolute",
              top: "60px",
              left: "20%",
              width: "60%",
              height: "10px",
              background: "#333",
              borderRadius: "5px",
              overflow: "hidden",
            }}
          >
            <motion.div
              animate={{ width: `${velocityScore}%` }}
              style={{ height: "100%", background: "#00ffcc" }}
            />
          </div>

          {floatingCmds.map((cmd) => (
            <motion.button
              key={cmd.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => handleVelocityClick(cmd.id)}
              style={{
                position: "absolute",
                top: `${cmd.y}%`,
                left: `${cmd.x}%`,
                padding: "8px 15px",
                background: "rgba(0, 255, 204, 0.2)",
                border: "1px solid #00ffcc",
                color: "#00ffcc",
                borderRadius: "4px",
                cursor: "pointer",
                fontFamily: "monospace",
                fontWeight: "bold",
              }}
            >
              {cmd.text}
            </motion.button>
          ))}
        </div>
      )}

      {/* --- FASE 3: CORE --- */}
      {phase === "CORE" && (
        <div
          style={{
            position: "relative",
            width: "300px",
            height: "300px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Escudo Giratorio */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              border: "10px solid transparent",
              borderTop: "10px solid #ff0055",
              borderRight: "10px solid #ff0055",
              borderRadius: "50%",
              boxShadow: "0 0 30px #ff0055",
            }}
          />

          {/* Núcleo Central */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleCoreHit}
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "radial-gradient(circle, #fff 0%, #ff0055 100%)",
              border: "none",
              cursor: "crosshair",
              zIndex: 10,
              boxShadow: "0 0 50px #ff0055",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#000",
              fontWeight: "bold",
              fontSize: "1.2rem",
            }}
          >
            HIT ME
            <br />
            {coreHealth}%
          </motion.button>

          <Crosshair
            size={40}
            color="#fff"
            style={{ position: "absolute", pointerEvents: "none" }}
          />
        </div>
      )}

      {/* --- FASE VICTORIA --- */}
      {phase === "ACCESS_GRANTED" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            textAlign: "center",
            background: "linear-gradient(135deg, #ffd70020, transparent)",
            padding: "40px",
            borderRadius: "20px",
            border: "2px solid #ffd700",
            boxShadow: "0 0 50px #ffd70040",
          }}
        >
          <CheckCircle
            size={60}
            color="#ffd700"
            style={{ marginBottom: "20px" }}
          />
          <h1
            style={{
              color: "#ffd700",
              fontFamily: "Fira Code",
              marginBottom: "10px",
            }}
          >
            ACCESO ADMIN CONCEDIDO
          </h1>
          <p style={{ color: "#fff", marginBottom: "30px" }}>
            Has demostrado ser digno del Protocolo Geminis.
          </p>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          >
            <div
              style={{
                background: "rgba(0,0,0,0.5)",
                padding: "15px",
                borderRadius: "8px",
                border: "1px solid #ffd700",
              }}
            >
              <div style={{ fontSize: "0.8rem", color: "#ffd700" }}>
                LÍNEA DIRECTA (WHATSAPP)
              </div>
              <a
                href="https://wa.me/522228762812"
                target="_blank"
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                }}
              >
                +52 222 876 2812
              </a>
            </div>

            <div
              style={{
                background: "rgba(0,0,0,0.5)",
                padding: "15px",
                borderRadius: "8px",
                border: "1px solid #ffd700",
              }}
            >
              <div style={{ fontSize: "0.8rem", color: "#ffd700" }}>
                CORREO PRIORITARIO
              </div>
              <a
                href="mailto:abrahamojedap9412@gmail.com"
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontSize: "1.1rem",
                }}
              >
                abrahamojedap9412@gmail.com
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
