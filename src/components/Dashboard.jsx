import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Linkedin,
  Github,
  Facebook,
  Video,
  MessageCircle,
  Palette,
  FileText,
  Play,
  Download,
  ExternalLink,
  X,
  Instagram,
} from "lucide-react";
import SkillsWarRoom from "./SkillsWarRoom";
import SystemOverride from "./SystemOverride";
import Typewriter from "./Typewriter";
import HoloCard from "./HoloCard"; // Asegúrate de tener este componente de la respuesta anterior
import { cvData } from "../data/cvData";
import { playSound } from "./AudioSystem";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("profile");
  const [currentProfile, setCurrentProfile] = useState(cvData.profiles.default);
  const [showTeaser, setShowTeaser] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (["projects", "skills", "hacker_game"].includes(activeTab)) {
      setCurrentProfile(cvData.profiles.tech);
    } else if (activeTab === "gallery") {
      setCurrentProfile(cvData.profiles.creative);
    } else {
      setCurrentProfile(cvData.profiles.default);
    }
  }, [activeTab]);

  const IconMap = {
    Linkedin,
    Github,
    Facebook,
    Video,
    MessageCircle,
    Palette,
    Instagram,
  };

  return (
    <div
      className="dashboard-container"
      style={{
        width: "95%",
        maxWidth: "1500px",
        height: isMobile ? "95vh" : "90vh",
        background: "var(--glass-bg)",
        backdropFilter: "blur(15px)",
        border: "1px solid var(--glass-border)",
        borderRadius: "16px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "0 0 60px rgba(0,0,0,0.5)",
        marginTop: isMobile ? "10px" : "0",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          padding: "20px 30px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(0,0,0,0.2)",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img
            src={currentProfile.logo}
            alt="Logo"
            style={{
              height: "55px",
              filter: `drop-shadow(0 0 12px ${currentProfile.color})`,
              transition: "0.5s",
            }}
          />
          <h1
            style={{
              fontSize: "1.3rem",
              letterSpacing: "2px",
              color: "#fff",
              fontFamily: "Fira Code",
              textTransform: "uppercase",
            }}
          >
            ABRAHAM OJEDA P.
          </h1>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          {cvData.socials.map((s) => {
            const Icon = IconMap[s.icon] || ExternalLink;
            return (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                style={{
                  color: "#ddd",
                  padding: "8px",
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: "50%",
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = currentProfile.color;
                  e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                  playSound("hover");
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#ddd";
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                }}
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </header>

      <div
        style={{
          flex: 1,
          display: "flex",
          overflow: "hidden",
          flexDirection: isMobile ? "column" : "row",
        }}
      >
        {/* SIDEBAR */}
        <nav
          style={{
            width: isMobile ? "100%" : "260px",
            minWidth: isMobile ? "100%" : "260px",
            background: "rgba(0,0,0,0.3)",
            padding: "30px 0",
            display: "flex",
            flexDirection: isMobile ? "row" : "column",
            overflowX: isMobile ? "auto" : "hidden",
            overflowY: isMobile ? "hidden" : "auto",
            flexShrink: 0,
            borderRight: isMobile ? "none" : "1px solid rgba(255,255,255,0.05)",
            gap: isMobile ? "10px" : "5px",
          }}
        >
          {!isMobile && (
            <div
              style={{
                textAlign: "center",
                marginBottom: "40px",
                padding: "0 20px",
              }}
            >
              <div
                className="box-glow"
                style={{
                  width: "140px",
                  height: "140px",
                  borderRadius: "50%",
                  margin: "0 auto 20px",
                  overflow: "hidden",
                  border: `3px solid ${currentProfile.color}`,
                  transition: "0.5s",
                }}
              >
                <img
                  src={currentProfile.avatar}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <h3
                style={{
                  fontSize: "0.9rem",
                  color: "#fff",
                  letterSpacing: "1px",
                  fontWeight: "bold",
                }}
              >
                PROTOCOLO GEMINIS
              </h3>
              <div
                style={{
                  fontSize: "0.7rem",
                  color: currentProfile.color,
                  marginTop: "5px",
                }}
              >
                {currentProfile.role}
              </div>
            </div>
          )}
          {[
            "profile",
            "experience",
            "projects",
            "gallery",
            "certifications",
            "skills",
            "hacker_game",
          ].map((tab) => (
            <div
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                playSound("click");
              }}
              style={{
                padding: "15px 30px",
                cursor: "pointer",
                color: activeTab === tab ? "#fff" : "#888",
                borderLeft:
                  !isMobile && activeTab === tab
                    ? `4px solid ${currentProfile.color}`
                    : "4px solid transparent",
                background:
                  activeTab === tab
                    ? `linear-gradient(90deg, ${currentProfile.color}20, transparent)`
                    : "transparent",
                transition: "0.3s",
                textTransform: "uppercase",
                fontSize: "0.85rem",
                letterSpacing: "1px",
                fontWeight: activeTab === tab ? "bold" : "normal",
                whiteSpace: "nowrap",
              }}
            >
              {tab.replace("_", " ")}
            </div>
          ))}
        </nav>

        {/* CONTENT */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            flex: 1,
            padding: isMobile ? "20px" : "40px 60px",
            overflowY: "auto",
            position: "relative",
          }}
        >
          {activeTab === "profile" && (
            <div style={{ maxWidth: "800px" }}>
              <h1
                style={{
                  fontSize: isMobile ? "2.5rem" : "4rem",
                  marginBottom: "10px",
                  background: `linear-gradient(to right, #fff, ${currentProfile.color})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: "Fira Code",
                }}
              >
                <Typewriter text="Zaid Abraham Ojeda Pérez" speed={80} />
              </h1>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "15px",
                  marginBottom: "30px",
                  color: "#aaa",
                  fontSize: "0.95rem",
                }}
              >
                <span>🎂 31 años</span>
                <span>|</span>
                <span>📍 Puebla, Pue.</span>
                <span>|</span>
                <span>📞 222-876-2812</span>
              </div>
              <h2
                style={{
                  fontSize: "1.4rem",
                  color: "#fff",
                  marginBottom: "5px",
                }}
              >
                Lic. Administración de Empresas
              </h2>
              <div
                style={{
                  fontSize: "1rem",
                  color: currentProfile.color,
                  marginBottom: "30px",
                  fontFamily: "monospace",
                }}
              >
                Cédula Prof: 12983576
              </div>
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "#ccc",
                  lineHeight: "1.8",
                  textAlign: "justify",
                  marginBottom: "50px",
                  borderLeft: `2px solid ${currentProfile.color}`,
                  paddingLeft: "20px",
                }}
              >
                {cvData.info.bio}
              </p>
              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                <a
                  href={cvData.info.cvFile}
                  download
                  target="_blank"
                  className="btn-cyber"
                  style={{
                    padding: "15px 30px",
                    background: currentProfile.color,
                    color: "#000",
                    borderRadius: "4px",
                    textDecoration: "none",
                    fontWeight: "bold",
                    boxShadow: `0 0 30px ${currentProfile.color}60`,
                  }}
                >
                  <Download
                    size={18}
                    style={{ marginRight: "8px", verticalAlign: "middle" }}
                  />{" "}
                  DESCARGAR CV
                </a>
                <button
                  onClick={() => setShowTeaser(true)}
                  style={{
                    padding: "15px 30px",
                    border: `1px solid ${currentProfile.color}`,
                    background: "transparent",
                    color: currentProfile.color,
                    borderRadius: "4px",
                    cursor: "pointer",
                    letterSpacing: "1px",
                    fontWeight: "bold",
                  }}
                >
                  <Play
                    size={18}
                    style={{ marginRight: "8px", verticalAlign: "middle" }}
                  />{" "}
                  VER TEASER
                </button>
              </div>
              <img
                src={cvData.profiles.default.logo}
                style={{
                  position: "absolute",
                  bottom: "40px",
                  right: "40px",
                  width: "100px",
                  opacity: 0.1,
                  filter: "grayscale(100%)",
                }}
              />
            </div>
          )}

          {activeTab === "experience" && (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "25px" }}
            >
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  color: currentProfile.color,
                  marginBottom: "10px",
                  fontFamily: "Fira Code",
                }}
              >
                // EXPERIENCIA & DESARROLLO
              </motion.h2>
              {cvData.experience.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    scale: 1.01,
                    backgroundColor: "rgba(255,255,255,0.04)",
                  }}
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    padding: "25px",
                    borderRadius: "12px",
                    borderLeft: `4px solid ${currentProfile.color}`,
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "8px",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <h3
                      style={{ color: "#fff", fontSize: "1.3rem", margin: 0 }}
                    >
                      {job.role}
                    </h3>
                    <span
                      style={{
                        color: "#000",
                        background: currentProfile.color,
                        padding: "2px 10px",
                        borderRadius: "12px",
                        fontWeight: "bold",
                        fontSize: "0.75rem",
                      }}
                    >
                      {job.period}
                    </span>
                  </div>
                  <div
                    style={{
                      color: "#aaa",
                      marginBottom: "15px",
                      fontSize: "0.95rem",
                      fontStyle: "italic",
                    }}
                  >
                    {job.company}
                  </div>
                  <ul
                    style={{
                      color: "#ccc",
                      fontSize: "0.95rem",
                      paddingLeft: "20px",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    {job.details.map((d, k) => (
                      <li key={k} style={{ marginBottom: "5px" }}>
                        {d}
                      </li>
                    ))}
                  </ul>
                  {job.links && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "10px",
                        marginTop: "15px",
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        paddingTop: "15px",
                      }}
                    >
                      {job.links.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                            padding: "8px 15px",
                            borderRadius: "20px",
                            border: `1px solid ${currentProfile.color}`,
                            color: "#fff",
                            textDecoration: "none",
                            fontSize: "0.8rem",
                            transition: "0.3s",
                            background: "rgba(0,0,0,0.3)",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background =
                              currentProfile.color;
                            e.currentTarget.style.color = "#000";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background =
                              "rgba(0,0,0,0.3)";
                            e.currentTarget.style.color = "#fff";
                          }}
                        >
                          <ExternalLink size={14} />
                          {link.name}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "gallery" && (
            <div>
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginBottom: "30px",
                  flexWrap: "wrap",
                }}
              >
                {["all", "logotipos", "tarjetas", "trazos"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    style={{
                      padding: "8px 20px",
                      background:
                        filter === cat
                          ? currentProfile.color
                          : "rgba(255,255,255,0.1)",
                      color: filter === cat ? "#000" : "#ddd",
                      border: "none",
                      borderRadius: "20px",
                      cursor: "pointer",
                      textTransform: "uppercase",
                      fontSize: "0.75rem",
                      fontWeight: "bold",
                      transition: "0.3s",
                    }}
                  >
                    {cat === "all" ? "TODO" : cat}
                  </button>
                ))}
              </div>
              <div
                style={{
                  columns: isMobile ? "2 150px" : "3 220px",
                  gap: "20px",
                }}
              >
                {cvData.gallery
                  .filter((img) => filter === "all" || img.category === filter)
                  .map((img, i) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={img.src}
                      onClick={() => setLightboxImg(img.src)}
                      style={{
                        breakInside: "avoid",
                        marginBottom: "20px",
                        borderRadius: "8px",
                        overflow: "hidden",
                        border: `1px solid ${currentProfile.color}40`,
                        background: "#000",
                        cursor: "zoom-in",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                      }}
                    >
                      <img
                        src={img.src}
                        alt={img.title}
                        style={{
                          width: "100%",
                          display: "block",
                          opacity: 0.9,
                        }}
                      />
                      <div
                        style={{
                          padding: "10px",
                          fontSize: "0.75rem",
                          color: "#fff",
                          background: "rgba(255,255,255,0.05)",
                          borderTop: `1px solid ${currentProfile.color}20`,
                        }}
                      >
                        {img.title}
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          )}

          {/* PROJECTS Y OTROS TABS SE MANTIENEN IGUAL QUE EL CÓDIGO ANTERIOR */}
          {activeTab === "projects" && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "30px",
              }}
            >
              {cvData.projects.map((p, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -8,
                    boxShadow: `0 0 25px ${currentProfile.color}60`,
                  }}
                  onClick={() => setLightboxImg(p.image || p.video)}
                  style={{
                    background: "rgba(0,0,0,0.7)",
                    borderRadius: "16px",
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.1)",
                    cursor: "pointer",
                    transition: "0.3s",
                  }}
                >
                  <div
                    style={{
                      height: "220px",
                      background: "#000",
                      position: "relative",
                    }}
                  >
                    {p.video ? (
                      <video
                        src={p.video}
                        muted
                        loop
                        onMouseEnter={(e) => e.target.play()}
                        onMouseLeave={(e) => e.target.pause()}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          opacity: 0.9,
                        }}
                      />
                    ) : (
                      <img
                        src={p.image}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          opacity: 0.9,
                        }}
                      />
                    )}
                    <div
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        background: currentProfile.color,
                        color: "#000",
                        padding: "4px 12px",
                        borderRadius: "20px",
                        fontSize: "0.75rem",
                        fontWeight: "bold",
                      }}
                    >
                      {p.status}
                    </div>
                  </div>
                  <div style={{ padding: "25px" }}>
                    <h3
                      style={{
                        color: "#fff",
                        marginBottom: "12px",
                        fontSize: "1.3rem",
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.95rem",
                        color: "#bbb",
                        marginBottom: "20px",
                        lineHeight: "1.5",
                      }}
                    >
                      {p.desc}
                    </p>
                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                    >
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: "0.75rem",
                            border: `1px solid ${currentProfile.color}40`,
                            background: `${currentProfile.color}10`,
                            padding: "4px 10px",
                            borderRadius: "20px",
                            color: "#ddd",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "certifications" && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "25px",
                padding: "10px",
              }}
            >
              {cvData.certifications.map((cert) => (
                <HoloCard
                  key={cert.id}
                  cert={cert}
                  color={currentProfile.color}
                />
              ))}
            </div>
          )}

          {activeTab === "skills" && <SkillsWarRoom />}
          {activeTab === "hacker_game" && <SystemOverride />}
        </motion.div>
      </div>

      {/* FOOTER */}
      <footer
        style={{
          padding: "15px 40px",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(0,0,0,0.4)",
          color: "#555",
          fontSize: "0.75rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>© 2025 Abraham Ojeda. Todos los derechos reservados.</div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span>SYSTEM_STATUS: ONLINE</span>
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#00ff00",
              boxShadow: "0 0 10px #00ff00",
            }}
          ></div>
        </div>
      </footer>

      {/* MODALES */}
      <AnimatePresence>
        {lightboxImg && (
          <div
            onClick={() => setLightboxImg(null)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 20000,
              background: "rgba(0,0,0,0.95)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
            }}
          >
            {lightboxImg.endsWith(".mp4") ? (
              <video
                src={lightboxImg}
                autoPlay
                loop
                controls
                style={{
                  maxWidth: "100%",
                  maxHeight: "90%",
                  boxShadow: `0 0 50px ${currentProfile.color}`,
                }}
              />
            ) : (
              <img
                src={lightboxImg}
                style={{
                  maxWidth: "100%",
                  maxHeight: "90%",
                  boxShadow: `0 0 50px ${currentProfile.color}`,
                }}
              />
            )}
            <button
              style={{
                position: "absolute",
                top: 30,
                right: 30,
                background: "transparent",
                border: "none",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              <X size={40} />
            </button>
          </div>
        )}
        {showTeaser && (
          <div
            onClick={() => setShowTeaser(false)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 10000,
              background: "rgba(0,0,0,0.95)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "90%",
                maxWidth: "1000px",
                aspectRatio: "16/9",
                boxShadow: `0 0 100px ${currentProfile.color}`,
              }}
            >
              <video
                controls
                autoPlay
                style={{ width: "100%", height: "100%" }}
              >
                <source src="/videos/teaser.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
