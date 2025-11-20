import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Smartphone,
  Activity,
  Globe,
  Layout,
  Monitor,
  PenTool,
  FileText,
  Download,
} from "lucide-react";

const IconMap = {
  Shield,
  Smartphone,
  Activity,
  Globe,
  Layout,
  Monitor,
  PenTool,
};

export default function HoloCard({ cert, color }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateXValue = ((y - centerY) / centerY) * -10; // Invertir eje Y
    const rotateYValue = ((x - centerX) / centerX) * 10;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const Icon = IconMap[cert.icon] || FileText;

  return (
    <motion.div
      style={{
        perspective: "1000px",
        height: "100%",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setRotateX(0);
        setRotateY(0);
      }}
    >
      <motion.div
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: "preserve-3d",
          background: "rgba(20, 20, 30, 0.6)",
          border: `1px solid ${isHovered ? color : "rgba(255,255,255,0.1)"}`,
          borderRadius: "15px",
          padding: "25px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          boxShadow: isHovered ? `0 0 30px ${color}30` : "none",
          transition: "border 0.3s, box-shadow 0.3s",
        }}
      >
        {/* Fondo Holográfico (Gradiente) */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `linear-gradient(135deg, ${color}10 0%, transparent 100%)`,
            zIndex: -1,
          }}
        />

        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "start",
              marginBottom: "15px",
            }}
          >
            <div
              style={{
                background: `${color}20`,
                padding: "10px",
                borderRadius: "50%",
              }}
            >
              <Icon size={24} color={color} />
            </div>
            <span
              style={{
                fontSize: "0.7rem",
                background: "#000",
                padding: "4px 8px",
                borderRadius: "4px",
                color: "#888",
                border: "1px solid #333",
              }}
            >
              VERIFIED
            </span>
          </div>

          <h3
            style={{
              color: "#fff",
              fontSize: "1.1rem",
              marginBottom: "5px",
              lineHeight: "1.3",
            }}
          >
            {cert.name}
          </h3>
          <div
            style={{
              color: color,
              fontSize: "0.8rem",
              fontWeight: "bold",
              marginBottom: "15px",
            }}
          >
            {cert.provider}
          </div>

          <p style={{ color: "#aaa", fontSize: "0.85rem", lineHeight: "1.5" }}>
            {cert.desc}
          </p>
        </div>

        <a
          href={cert.file}
          target="_blank"
          style={{
            marginTop: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            background: isHovered ? color : "rgba(255,255,255,0.05)",
            color: isHovered ? "#000" : "#fff",
            textDecoration: "none",
            fontSize: "0.8rem",
            fontWeight: "bold",
            transition: "0.3s",
          }}
        >
          <Download size={16} /> VER CERTIFICADO
        </a>
      </motion.div>
    </motion.div>
  );
}
