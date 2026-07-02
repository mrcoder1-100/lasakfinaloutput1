"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export const TriFoldModal = ({
  course,
  onClose,
}: {
  course: {
    name: string;
    icon: React.ReactNode;
    duration: string;
    objective: string;
    phases: { title: string; items: string[] }[];
  };
  onClose: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setIsOpen(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const isMobileView = width < 768;
      setIsMobile(isMobileView);
      const targetWidth = isMobileView ? 360 : 1060; // 360px on mobile, 1060px on desktop
      if (width < targetWidth) {
        setScale(width / targetWidth);
      } else {
        setScale(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(onClose, 600);
  };

  const col1 = course.phases[0].items;
  const col2 = course.phases[1].items;
  const col3 = [...course.phases[2].items, "Live industrial project works"];
  const titles = [
    course.phases[0].title,
    course.phases[1].title,
    course.phases[2].title,
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 2500,
      }}
    >
      {/* Dimmed Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(2, 80, 139, 0.6)",
          backdropFilter: "blur(8px)",
        }}
        onClick={handleClose}
      />

      {/* Floating Close Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ delay: 0.3 }}
        onClick={handleClose}
        style={{
          position: "fixed",
          top: "2rem",
          right: "2rem",
          zIndex: 1050,
          background: "rgba(2, 80, 139, 0.8)",
          border: "1px solid rgba(30, 179, 229, 0.5)",
          color: "#1eb3e5",
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        }}
      >
        <X size={24} />
      </motion.button>

      {/* 3D Container Wrapper with Dynamic Scale for Mobile Viewports */}
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transformStyle: "preserve-3d",
        }}
      >
        <motion.div
          layoutId={`card-wrapper-${course.name}`}
          className="blueprint-modal-wrapper"
          style={{
            width: "340px",
            height: "500px",
            zIndex: 1010,
            position: "relative",
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            animate={{ rotateY: isOpen ? -180 : 0, z: isOpen ? 100 : 0 }}
            transition={{ type: "spring", stiffness: 30, damping: 20, mass: 1.8 }}
            style={{
              width: "100%",
              height: "100%",
              transformStyle: "preserve-3d",
              position: "relative",
            }}
          >
            {/* Front Cover */}
            <div
              className="glass-card"
              style={{
                backfaceVisibility: "hidden",
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1.5rem",
                }}
              >
                <div className="course-icon">{course.icon}</div>
                <div
                  style={{ display: "flex", gap: "8px", alignItems: "center" }}
                >
                  {(course.name === "SOLIDWORKS" || course.name === "CREO") && (
                    <div
                      className="course-duration"
                      style={{
                        background: "var(--accent-secondary)",
                        color: "#fff",
                        padding: "0.4rem 1rem",
                        borderRadius: "30px",
                        fontWeight: "700",
                        fontSize: "0.85rem",
                      }}
                    >
                      Certified Center
                    </div>
                  )}
                  <div
                    className="course-duration"
                    style={{
                      background: "var(--accent-red)",
                      color: "#fff",
                      padding: "0.4rem 1rem",
                      borderRadius: "30px",
                      fontWeight: "700",
                      fontSize: "0.85rem",
                    }}
                  >
                    {course.duration}
                  </div>
                </div>
              </div>
              <h3 className="course-title">{course.name}</h3>
              <p style={{ flex: 1 }}>{course.objective}</p>
            </div>

            {/* Blueprint Assembly (Back Face) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                position: "absolute",
                inset: 0,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Center Panel (Part 2 / Tabs on Mobile) */}
              <div
                className="blueprint-panel"
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "translateZ(0px)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {isMobile && (
                  <div style={{ display: "flex", gap: "6px", marginBottom: "1rem" }}>
                    {titles.map((t, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveTab(idx)}
                        style={{
                          flex: 1,
                          padding: "6px 2px",
                          fontSize: "0.7rem",
                          fontWeight: activeTab === idx ? "700" : "500",
                          background: activeTab === idx ? "rgba(30, 179, 229, 0.25)" : "rgba(255,255,255,0.05)",
                          border: "1px solid",
                          borderColor: activeTab === idx ? "#1eb3e5" : "rgba(255,255,255,0.1)",
                          color: activeTab === idx ? "#1eb3e5" : "#e2e8f0",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontFamily: "Outfit, sans-serif",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          transition: "all 0.2s ease",
                        }}
                      >
                        Phase {idx + 1}
                      </button>
                    ))}
                  </div>
                )}

                <h4 className="blueprint-title" style={{ textAlign: isMobile ? "left" : "center" }}>
                  {isMobile ? titles[activeTab] : titles[1]}
                </h4>
                <ul className="blueprint-list">
                  {(!isMobile ? col2 : activeTab === 0 ? col1 : activeTab === 1 ? col2 : col3).map((item: string, i: number) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                {(!isMobile || activeTab === 1) && (
                  <div className="blueprint-title-block">
                    DWG NO: LSK-26-01
                    <br />
                    SCALE: 1:1
                    <br />
                    STATUS: APPROVED
                  </div>
                )}
              </div>

              {/* Left Flap (Part 1) */}
              {!isMobile && (
                <motion.div
                  animate={{ rotateY: isOpen ? -15 : -179 }}
                  transition={{
                    type: "spring",
                    stiffness: 35,
                    damping: 22,
                    mass: 1.6,
                    delay: 0.2,
                  }}
                  className="blueprint-panel"
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    right: "100%",
                    width: "100%",
                    transformOrigin: "right center",
                    transform: "translateZ(1px)",
                    display: "flex",
                    flexDirection: "column",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="left-flap-crease"></div>
                  {/* Shadow Overlay for folding effect */}
                  <motion.div
                    animate={{ opacity: isOpen ? 0.2 : 0.8 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to right, rgba(0,0,0,0.5), transparent)",
                      pointerEvents: "none",
                      zIndex: 10,
                    }}
                  />
                  <div
                    style={{
                      position: "relative",
                      zIndex: 5,
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <h4
                      className="blueprint-title"
                      style={{ color: "#fff", fontSize: "1.2rem" }}
                    >
                      {titles[0]}
                    </h4>
                    <ul className="blueprint-list">
                      {col1.map((item: string, i: number) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {/* Right Flap (Part 3) */}
              {!isMobile && (
                <motion.div
                  animate={{ rotateY: isOpen ? 15 : 179 }}
                  transition={{
                    type: "spring",
                    stiffness: 35,
                    damping: 22,
                    mass: 1.6,
                    delay: 0.3,
                  }}
                  className="blueprint-panel"
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: "100%",
                    width: "100%",
                    transformOrigin: "left center",
                    transform: "translateZ(2px)",
                    display: "flex",
                    flexDirection: "column",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="right-flap-crease"></div>
                  {/* Shadow Overlay for folding effect */}
                  <motion.div
                    animate={{ opacity: isOpen ? 0.2 : 0.8 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to left, rgba(0,0,0,0.5), transparent)",
                      pointerEvents: "none",
                      zIndex: 10,
                    }}
                  />
                  <div
                    style={{
                      position: "relative",
                      zIndex: 5,
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <h4 className="blueprint-title" style={{ textAlign: "right" }}>
                      {titles[2]}
                    </h4>
                    <ul className="blueprint-list">
                      {col3.map((item: string, i: number) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
