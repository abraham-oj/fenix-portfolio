import React, { useState } from "react";
import { Smartphone, Lock, Unlock, Zap } from "lucide-react";
import { playSound } from "../AudioSystem";

export default function DeviceLab() {
  const [status, setStatus] = useState("LOCKED"); // LOCKED, FASTBOOT, UNLOCKED
  const [logs, setLogs] = useState([
    "Android Bootloader Interface v2.0",
    "Secure Boot: ENABLED",
    "Device State: LOCKED",
  ]);

  const handleAction = (action) => {
    playSound("click");
    if (status === "LOCKED" && action === "reboot_bootloader") {
      setLogs((prev) => [
        ...prev,
        "> Rebooting to Fastboot...",
        " Entering Fastboot Mode...",
      ]);
      setStatus("FASTBOOT");
    } else if (status === "FASTBOOT" && action === "oem_unlock") {
      setLogs((prev) => [
        ...prev,
        "> fastboot flashing unlock",
        "Warning: Unlocking bootloader will wipe data.",
        "Press 'CONFIRM' to proceed.",
      ]);
      setStatus("CONFIRMING");
    } else if (status === "CONFIRMING" && action === "confirm") {
      setLogs((prev) => [
        ...prev,
        "Erasing userdata...",
        "Erasing cache...",
        "Unlocking...",
        "OKAY [ 0.45s ]",
        "DEVICE STATE: UNLOCKED 🔓",
      ]);
      setStatus("UNLOCKED");
      playSound("hover");
    }
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        gap: "10px",
        padding: "10px",
        background: "#050505",
      }}
    >
      {/* PANEL IZQUIERDO: EL DISPOSITIVO FÍSICO (Visualización) */}
      <div
        style={{
          width: "140px",
          border: "2px solid #333",
          borderRadius: "15px",
          padding: "5px",
          background: "#111",
          display: "flex",
          flexDirection: "column",
          boxShadow: status === "UNLOCKED" ? "0 0 20px #00ff0040" : "none",
          transition: "0.5s",
        }}
      >
        {/* Pantalla del celular */}
        <div
          style={{
            flex: 1,
            background: "#000",
            borderRadius: "10px",
            padding: "10px",
            fontFamily: "monospace",
            fontSize: "0.5rem",
            color: status === "UNLOCKED" ? "#0f0" : "#d4d4d4",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {status === "LOCKED" && <Lock size={30} color="#ff5555" />}
          {status === "FASTBOOT" && <Zap size={30} color="#ffff00" />}
          {(status === "CONFIRMING" || status === "UNLOCKED") && (
            <Unlock size={30} color="#00ff00" />
          )}

          <div style={{ marginTop: "10px", textAlign: "center" }}>
            {status === "LOCKED" && "OS LOADING..."}
            {status === "FASTBOOT" && "FASTBOOT MODE"}
            {status === "CONFIRMING" && "CONFIRM UNLOCK?"}
            {status === "UNLOCKED" && "ROOT ACCESS"}
          </div>
        </div>
        {/* Botón Home físico */}
        <div
          style={{
            height: "15px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "30px",
              height: "4px",
              background: "#333",
              borderRadius: "2px",
            }}
          ></div>
        </div>
      </div>

      {/* PANEL DERECHO: INTERFAZ ADB (PC) */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div
          style={{
            flex: 1,
            background: "#000",
            border: "1px solid #333",
            borderRadius: "5px",
            padding: "10px",
            fontFamily: "monospace",
            fontSize: "0.75rem",
            color: "#00ffff",
            overflowY: "auto",
            minHeight: "0",
          }}
        >
          {logs.map((l, i) => (
            <div key={i} style={{ marginBottom: "4px" }}>
              {l}
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "10px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5px",
          }}
        >
          <button
            onClick={() => handleAction("reboot_bootloader")}
            disabled={status !== "LOCKED"}
            style={{
              padding: "8px",
              background: "#222",
              border: "1px solid #555",
              color: status === "LOCKED" ? "#fff" : "#444",
              cursor: "pointer",
              fontSize: "0.7rem",
            }}
          >
            adb reboot bootloader
          </button>
          <button
            onClick={() => handleAction("oem_unlock")}
            disabled={status !== "FASTBOOT"}
            style={{
              padding: "8px",
              background: "#222",
              border: "1px solid #555",
              color: status === "FASTBOOT" ? "#fff" : "#444",
              cursor: "pointer",
              fontSize: "0.7rem",
            }}
          >
            fastboot oem unlock
          </button>
          {status === "CONFIRMING" && (
            <button
              onClick={() => handleAction("confirm")}
              style={{
                gridColumn: "span 2",
                padding: "8px",
                background: "#ff0055",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "0.8rem",
                animation: "blink 1s infinite",
              }}
            >
              CONFIRM UNLOCK (VOLUME UP)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
