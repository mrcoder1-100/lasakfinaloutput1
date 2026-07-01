"use client";

import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";

export const CardFooter = ({
  tags,
  ctaText = "View Syllabus",
  isFlipped = false,
}: {
  tags: string[];
  ctaText?: string;
  isFlipped?: boolean;
}) => (
  <div style={{ marginTop: "auto", zIndex: 10 }}>
    <div className="course-tags">
      {tags?.map((tag, i) => (
        <span key={i} className="course-tag">
          {tag}
        </span>
      ))}
    </div>
    <div className="card-cta">
      {ctaText} {isFlipped ? <RotateCw size={16} /> : <ArrowRight size={16} />}
    </div>
  </div>
);

export const GridTile = ({
  course,
  onClick,
}: {
  course: {
    name: string;
    duration: string;
    icon: React.ReactNode;
    objective: string;
    tags?: string[];
  };
  onClick: () => void;
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      layoutId={`card-wrapper-${course.name}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      style={{
        perspective: 1500,
        cursor: "pointer",
        height: "100%",
        minHeight: "380px",
      }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        initial="initial"
        whileHover="hover"
        className="glass-card interactive-tile"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Dynamic Spotlight Effect */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            background: useMotionTemplate`
              radial-gradient(
                600px circle at ${mouseX}px ${mouseY}px,
                rgba(30, 179, 229, 0.12),
                transparent 80%
              )
            `,
            opacity: 0,
          }}
          variants={{
            hover: { opacity: 1 },
            initial: { opacity: 0 },
          }}
          transition={{ duration: 0.3 }}
        />

        <motion.div
          variants={{
            initial: { rotateX: 0, rotateY: 0 },
            hover: { rotateX: 10, rotateY: -10 },
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{
            transformStyle: "preserve-3d",
            width: "100%",
            height: "100%",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            zIndex: 1,
          }}
        >
          <motion.div
            variants={{ hover: { translateZ: 80 } }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "1.5rem",
            }}
          >
            <div className="course-icon">{course.icon}</div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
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
          </motion.div>

          <motion.h3
            variants={{ hover: { translateZ: 60 } }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="course-title"
          >
            {course.name}
          </motion.h3>

          <motion.p
            variants={{ hover: { translateZ: 40 } }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ flex: 1 }}
          >
            {course.objective}
          </motion.p>

          <motion.div
            variants={{ hover: { translateZ: 100 } }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ marginTop: "auto" }}
          >
            <CardFooter
              tags={course.tags || []}
              ctaText="Unfold Blueprint"
              isFlipped={false}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
