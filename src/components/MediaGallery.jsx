import React from "react";
import { motion } from "framer-motion";

export default function MediaGallery({ items }) {
  if (!items) return null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
        gap: "15px",
      }}
    >
      {items.map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05, borderColor: "var(--neon-cyan)" }}
          style={{
            border: "1px solid #333",
            borderRadius: "8px",
            overflow: "hidden",
            background: "#000",
            position: "relative",
            cursor: "pointer",
          }}
        >
          {item.type === "video" ? (
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100px",
                background: "#111",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: "2rem" }}>▶️</span>
              {/* Aquí iría tu tag <video> real si lo tuvieras subido */}
            </div>
          ) : (
            <div style={{ width: "100%", height: "100px", background: "#222" }}>
              {/* Placeholder si no hay imagen real aun */}
              {item.src.includes("design") ? (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#555",
                  }}
                >
                  IMG NOT FOUND
                </div>
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
            </div>
          )}
          <div
            style={{
              padding: "5px 10px",
              fontSize: "0.7rem",
              color: "var(--neon-cyan)",
            }}
          >
            {item.title}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
