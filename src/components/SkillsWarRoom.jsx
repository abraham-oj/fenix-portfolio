import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Smartphone,
  Brain,
  Code,
  Activity,
  TrendingUp,
} from "lucide-react";

// IMPORTAMOS LOS MÓDULOS (ISLAS INTERNAS)
import TerminalApp from "./skills/TerminalApp";
import ObsidianGraph from "./skills/ObsidianGraph";
import CodeEditor from "./skills/CodeEditor";
import DeviceLab from "./skills/DeviceLab";

export default function SkillsWarRoom() {
  const [activeModule, setActiveModule] = useState("linux"); // Default start

  const modules = [
    {
      id: "linux",
      title: "TERMINAL",
      icon: Terminal,
      color: "#00ff00",
      comp: <TerminalApp />,
    },
    {
      id: "obsidian",
      title: "CEREBRO",
      icon: Brain,
      color: "#bc13fe",
      comp: <ObsidianGraph />,
    },
    {
      id: "astro",
      title: "IDE CODE",
      icon: Code,
      color: "#ff5d01",
      comp: <CodeEditor />,
    },
    {
      id: "hardware",
      title: "HARDWARE",
      icon: Smartphone,
      color: "#00ffff",
      comp: <DeviceLab />,
    },
  ];

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ color: "#fff", fontFamily: "Fira Code" }}>
          // SKILL WAR ROOM
        </h2>
        <div style={{ fontSize: "0.7rem", color: "#666" }}>
          MODO: INTERACTIVO
        </div>
      </div>

      {/* MENU DE PESTAÑAS TIPO DOCK */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "15px",
          overflowX: "auto",
          paddingBottom: "5px",
        }}
      >
        {modules.map((mod) => (
          <motion.button
            key={mod.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveModule(mod.id)}
            style={{
              flex: 1,
              minWidth: "100px",
              background:
                activeModule === mod.id
                  ? `linear-gradient(180deg, ${mod.color}20, transparent)`
                  : "rgba(255,255,255,0.03)",
              border: `1px solid ${
                activeModule === mod.id ? mod.color : "rgba(255,255,255,0.1)"
              }`,
              borderRadius: "8px",
              padding: "10px",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "5px",
              color: activeModule === mod.id ? "#fff" : "#888",
            }}
          >
            <mod.icon
              size={20}
              color={activeModule === mod.id ? mod.color : "#666"}
            />
            <span
              style={{
                fontSize: "0.65rem",
                fontWeight: "bold",
                letterSpacing: "1px",
              }}
            >
              {mod.title}
            </span>
          </motion.button>
        ))}
      </div>

      {/* MONITOR PRINCIPAL */}
      <div
        className="box-glow"
        style={{
          height: "350px",
          background: "#050505",
          borderRadius: "12px",
          border: "1px solid rgba(255,255,255,0.1)",
          overflow: "hidden",
          position: "relative",
          boxShadow: "inset 0 0 50px #000",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ height: "100%", width: "100%" }}
          >
            {modules.find((m) => m.id === activeModule).comp}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* BARRAS SECUNDARIAS */}
      <div
        style={{
          marginTop: "25px",
          padding: "15px",
          background: "rgba(255,255,255,0.02)",
          borderRadius: "10px",
        }}
      >
        <h3
          style={{
            fontSize: "0.8rem",
            color: "#666",
            marginBottom: "15px",
            textTransform: "uppercase",
          }}
        >
          Competencias Estratégicas
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            { name: "Optimización de Procesos (ISO 9001)", val: 95 },
            { name: "Marketing Digital 360", val: 85 },
          ].map((s) => (
            <div key={s.name}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.75rem",
                  color: "#aaa",
                  marginBottom: "4px",
                }}
              >
                <span>{s.name}</span>
                <span>{s.val}%</span>
              </div>
              <div
                style={{
                  height: "4px",
                  background: "#222",
                  borderRadius: "2px",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.val}%` }}
                  transition={{ duration: 1 }}
                  style={{ height: "100%", background: "#4E75FF" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
