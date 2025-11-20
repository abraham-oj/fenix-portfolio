import React from "react";
import { motion } from "framer-motion";

export default function IntroScreen({ onComplete }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 9999,
        background: "#000",
      }}
    >
      <video
        autoPlay
        muted
        playsInline
        onEnded={onComplete}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      >
        <source src="/videos/intro.mp4" type="video/mp4" />
      </video>
      <button
        onClick={onComplete}
        style={{
          position: "absolute",
          bottom: "30px",
          right: "30px",
          padding: "10px 20px",
          background: "rgba(0,0,0,0.5)",
          border: "1px solid #fff",
          color: "#fff",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        SALTAR INTRO [ENTER]
      </button>
    </div>
  );
}
