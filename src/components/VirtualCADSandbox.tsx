"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/app/data/products";
import ProductRotationEngine from "@/components/ProductRotationEngine";
import {
  Compass,
  Layers,
  Move,
  Check,
  Sliders,
  Database,
  Terminal,
  Gauge,
} from "lucide-react";

type Phase = {
  id: string;
  title: string;
  software: string[];
  objective: string;
  details: string;
  checklist: string[];
  hudOverlay: string;
};

const phases: Phase[] = [
  {
    id: "sketching",
    title: "1. Sketching & Blueprint Reading",
    software: ["AutoCAD", "SolidWorks Sketcher"],
    objective:
      "Reading industrial drawings and creating fully constrained 2D sketches.",
    details:
      "Master geometric relations (parallelism, tangency, concentricity) and dimensional constraints. Students learn to translate complex paper blueprints into clean sketches that serve as stable foundations for 3D features.",
    checklist: [
      "Orthographic & Isometric Views",
      "Geometric Constraints",
      "Dimensioning Standards",
      "Blueprint Symbols & GD&T Intro",
    ],
    hudOverlay: "SKETCH_BOUNDING_BOX",
  },
  {
    id: "modeling",
    title: "2. 3D Part Modelling",
    software: ["SolidWorks", "Creo", "CATIA", "NX CAD", "Inventor"],
    objective:
      "Parametric 3D solid modeling, sheet metal, and advanced surface designs.",
    details:
      "Build complex parts using extrusion, revolves, sweeps, lofts, and pattern features. Gain specialized skills in sheet metal design (bend allowances, k-factors), weldments, and smooth styling surfaces used in aerospace and automotive bodies.",
    checklist: [
      "Parametric Feature Trees",
      "Sheet Metal & Flat Patterns",
      "Surface Lofting & Sweeps",
      "Feature Relations & Parent-Child Trees",
    ],
    hudOverlay: "SOLID_MODELLING",
  },
  {
    id: "assembly",
    title: "3. Assembly & Kinematic Mating",
    software: ["SolidWorks Assembly", "Creo Assembly", "NX CAD Mating"],
    objective:
      "Constraining multi-component assemblies, gear mates, and interference checks.",
    details:
      "Learn bottom-up and top-down assembly methods. Set up mechanical and gear mates to simulate movement (such as this 80:1 hypoid gear drive). Perform interference and clearance analysis to prevent mechanical overlap before prototyping.",
    checklist: [
      "Concentric, Coincident, & Gear Mating",
      "Interference & Clearance Detection",
      "Exploded Views & Bill of Materials (BOM)",
      "Tolerance Stack-up Analysis",
    ],
    hudOverlay: "KINEMATIC_MATE",
  },
  {
    id: "fea",
    title: "4. Finite Element Analysis (FEA)",
    software: ["ANSYS Static", "HyperMesh Mesh Tool", "ANSA Pre-processor"],
    objective: "Structural, thermal, and dynamic load stress simulations.",
    details:
      "Translate CAD designs into mathematical models. Create premium tetrahedral and hexahedral meshes (1D, 2D, 3D), apply boundary constraints (fixed supports, force loads of up to 1,200 Nm), and solve for safety factors, stress, and thermal deformation.",
    checklist: [
      "CAD Geometry Cleanup & Healing",
      "Hexahedral & Tetrahedral Meshing",
      "Von Mises Stress Analysis",
      "Thermal Coefficient Deformations",
    ],
    hudOverlay: "FEA_SIMULATION",
  },
  {
    id: "manufacturing",
    title: "5. Manufacturing & CAM 3D Printing",
    software: ["MasterCAM", "NX CAM", "Cura", "Simplify3D"],
    objective:
      "Generating 3-axis milling G-code and optimizing 3D printing slicer parameters.",
    details:
      "Generate toolpaths for CNC machining (milling operations, cutting depths, G-code/M-code outputs). Adjust slicer settings (layer heights, infill patterns, cooling profiles) for additive manufacturing to print physical, dimensional-stable parts.",
    checklist: [
      "3-Axis CNC Milling Toolpaths",
      "G-Code & M-Code Post Processing",
      "Layer Height & Slicing Tolerances",
      "Cost & Filament Mass Estimation",
    ],
    hudOverlay: "CAM_TOOLPATH",
  },
];

export default function VirtualCADSandbox() {
  const [activePhase, setActivePhase] = useState<string>("sketching");
  const [showDragTip, setShowDragTip] = useState(true);
  const [gcodeLines, setGcodeLines] = useState<string[]>([]);
  const [hudMessage, setHudMessage] = useState("SYSTEM READY");

  const product = products[0]; // Gear assembly has the 200 frame sequence

  // Simulate scrolling G-code lines for the CAM phase
  useEffect(() => {
    if (activePhase !== "manufacturing") return;

    const commands = [
      "G00 X0.00 Y0.00 Z5.00 ; Rapid travel to safety height",
      "M03 S2400 ; Start spindle at 2400 RPM",
      "G01 Z-2.00 F800 ; Feed down to cutting depth",
      "G01 X12.50 Y8.25 F1200 ; Linear feed cut",
      "G02 X24.80 Y15.40 R12.5 F1000 ; Circular interpolation",
      "G01 X48.20 Y15.40 ; Linear cut along X-axis",
      "G01 X48.20 Y32.10 ; Linear cut along Y-axis",
      "G03 X35.40 Y45.00 R12.8 F1000 ; Counter-clockwise arc cut",
      "G01 X10.00 Y45.00 ; Linear cut back to border",
      "G01 Z5.00 ; Retract spindle",
      "G00 X0.00 Y0.00 ; Rapid back to home position",
      "M05 ; Stop spindle",
      "M30 ; Program end and rewind",
    ];

    let count = 0;
    const interval = setInterval(() => {
      setGcodeLines((prev) => {
        const next = [...prev, commands[count % commands.length]];
        if (next.length > 5) next.shift(); // Keep only latest 5 lines
        return next;
      });
      count++;
    }, 1200);

    return () => clearInterval(interval);
  }, [activePhase]);

  // Adjust HUD message when phase changes
  useEffect(() => {
    setTimeout(() => setHudMessage("CALIBRATING VIEWPORT..."), 0);
    const timer = setTimeout(() => {
      setHudMessage(`HUD: ${activePhase.toUpperCase()}_OVERLAY // STABLE`);
    }, 600);
    return () => clearTimeout(timer);
  }, [activePhase]);

  const activePhaseData = phases.find((p) => p.id === activePhase) || phases[0];

  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-[#0b0b0d] px-4 py-20 text-white sm:px-10 sm:py-24 lg:px-16">
      {/* Engineering grids */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.03] pointer-events-none" />
      <div className="absolute inset-0 blueprint-grid-fine opacity-[0.015] pointer-events-none" />

      {/* Lighting glow accents */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] radial-glow-cyan opacity-40 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] radial-glow-orange opacity-30 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Intro Header */}
        <div className="mb-12 max-w-3xl sm:mb-14">
          <span className="text-xs font-bold font-mono tracking-[0.3em] text-brand-cyan uppercase">
            Interactive Mechanical Lab
          </span>
          <h2 className="mt-4 font-heading text-3xl font-black tracking-tight leading-tight text-white sm:text-5xl">
            VIRTUAL CAD WORKSTATION
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed text-base sm:text-lg">
            Interact with our precision-engineered hypoid gear assembly.
            <strong> Click and drag or swipe on the viewport</strong> below to
            rotate the 3D model, and click the timeline tabs to see the
            curriculum stages involved in creating it.
          </p>
        </div>

        {/* Workstation Grid Layout */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* CAD VIEWPORT (Left/Middle Column - 7 Columns wide) */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#030304] shadow-2xl lg:col-span-7">
            {/* Viewport Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#08080a] px-4 py-3 font-mono text-[10px] text-slate-400 select-none sm:px-5 sm:py-3.5 sm:text-[11px]">
              <div className="flex min-w-0 items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="truncate text-emerald-400 font-bold uppercase tracking-wider">
                  {hudMessage}
                </span>
              </div>
              <div className="flex items-center gap-3 sm:gap-6">
                <span>VIEW: ISO_TRIMETRIC</span>
                <span className="hidden sm:inline">SCALE: 1:1.28</span>
              </div>
            </div>

            {/* Viewport Core Container */}
            <div
              className="relative flex-1 min-h-[300px] bg-black select-none sm:min-h-[420px] lg:min-h-[480px]"
              onPointerDown={() => setShowDragTip(false)}
            >
              {/* Bounding blueprint grids nested inside the dark viewport */}
              <div className="absolute inset-0 blueprint-grid opacity-[0.05] pointer-events-none" />
              <div className="absolute inset-0 blueprint-grid-fine opacity-[0.03] pointer-events-none" />

              {/* The 3D frame-rotator engine */}
              <ProductRotationEngine product={product} isIntroActive={false} />

              {/* Viewport Watermark Text Overlay */}
              <div className="absolute top-5 left-5 pointer-events-none z-20 font-mono text-[10px] text-white/20 select-none tracking-widest leading-relaxed">
                LASAK EDU LABS // HYPOID_DRIVE_ASSEMBLY
                <br />
                TOLERANCE PARAMETERS: SUB-MICRON (Ra &lt; 0.1 μm)
              </div>

              {/* Coordinate axis widget (bottom-left) */}
              <div className="pointer-events-none absolute bottom-4 left-4 z-20 hidden items-center gap-2 rounded-md border border-white/5 bg-black/40 px-3 py-2 font-mono text-[10px] text-slate-400 select-none backdrop-blur sm:flex">
                <div className="relative w-8 h-8 flex items-center justify-center border border-white/15 rounded-full">
                  <div className="absolute w-5 h-0.5 bg-red-500 left-4 origin-left -rotate-30">
                    <span className="absolute -right-3 -top-1.5 text-[8px] text-red-500 font-bold scale-90">
                      X
                    </span>
                  </div>
                  <div className="absolute h-5 w-0.5 bg-green-500 bottom-4 origin-bottom -rotate-12">
                    <span className="absolute -top-3.5 -left-1 text-[8px] text-green-500 font-bold scale-90">
                      Y
                    </span>
                  </div>
                  <div className="absolute w-5 h-0.5 bg-blue-500 right-4 origin-right rotate-45">
                    <span className="absolute -left-3 -top-1.5 text-[8px] text-blue-500 font-bold scale-90">
                      Z
                    </span>
                  </div>
                </div>
                <div>
                  <span className="block text-white font-bold">
                    Z-AXIS ORIGIN
                  </span>
                  <span className="text-slate-500">ROTATION: ACTIVE</span>
                </div>
              </div>

              {/* Drag instruction tip overlay */}
              <AnimatePresence>
                {showDragTip && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute inset-0 z-20 flex cursor-pointer flex-col items-center justify-center bg-black/60 p-6 text-center backdrop-blur-[2px]"
                  >
                    <div className="w-14 h-14 rounded-full bg-brand-cyan/15 border border-brand-cyan/40 text-brand-cyan flex items-center justify-center animate-pulse mb-4">
                      <Move className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold uppercase tracking-wider text-white sm:text-lg">
                      Drag to rotate 3D
                    </h4>
                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-400 sm:text-sm">
                      Click and hold or touch-drag on the component screen to
                      inspect tolerances and dental meshing!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* HUD STATE OVERLAY MODE: Blueprint/Sketching grid dimensions */}
              {activePhase === "sketching" && (
                <div className="pointer-events-none absolute bottom-4 right-4 z-20 max-w-[12rem] rounded border border-brand-cyan/20 bg-brand-cyan/5 px-3 py-2 font-mono text-[8px] text-brand-cyan select-none sm:bottom-5 sm:right-5 sm:max-w-none sm:text-[9px]">
                  <div className="flex items-center gap-1.5 mb-1 text-[10px] font-bold">
                    <Compass className="w-3.5 h-3.5" />
                    <span>CONSTRAINTS // ACTIVE</span>
                  </div>
                  <div>• H-LINE: HORIZONTAL (FIXED)</div>
                  <div>• PROFILE Radius: 124.50 mm</div>
                  <div>• TOOTH DEGREE: 4.5° ±0.02°</div>
                </div>
              )}

              {/* HUD STATE OVERLAY MODE: Bounding Box Dimensions */}
              {activePhase === "modeling" && (
                <div className="pointer-events-none absolute bottom-4 right-4 z-20 max-w-[12rem] rounded border border-amber-500/20 bg-amber-500/5 px-3 py-2 font-mono text-[8px] text-amber-500 select-none sm:bottom-5 sm:right-5 sm:max-w-none sm:text-[9px]">
                  <div className="flex items-center gap-1.5 mb-1 text-[10px] font-bold">
                    <Sliders className="w-3.5 h-3.5 animate-pulse" />
                    <span>SOLID MODEL DATA</span>
                  </div>
                  <div>• SOLID TYPE: EXTRUDED HOUSING</div>
                  <div>• VOLUME: 452,180 mm³</div>
                  <div>• MASS COEFF: 3.42 kg (STEEL)</div>
                </div>
              )}

              {/* HUD STATE OVERLAY MODE: Gear Teeth Meshing Spec */}
              {activePhase === "assembly" && (
                <div className="pointer-events-none absolute bottom-4 right-4 z-20 max-w-[12rem] rounded border border-blue-400/20 bg-blue-400/5 px-3 py-2 font-mono text-[8px] text-blue-400 select-none sm:bottom-5 sm:right-5 sm:max-w-none sm:text-[9px]">
                  <div className="flex items-center gap-1.5 mb-1 text-[10px] font-bold">
                    <Layers className="w-3.5 h-3.5" />
                    <span>ASSEMBLY MATES</span>
                  </div>
                  <div>• MATE TYPE: HYPOID COUPLING</div>
                  <div>• BACKLASH limit: &lt; 0.5 Arc-Min</div>
                  <div>• GEAR RATIO: 80:1 PARAMETRIC</div>
                </div>
              )}

              {/* HUD STATE OVERLAY MODE: Stress scale gradient (FEA) */}
              {activePhase === "fea" && (
                <div className="pointer-events-none absolute bottom-4 right-4 z-20 flex max-w-[13rem] flex-col gap-2 rounded border border-red-400/20 bg-red-400/5 p-3 font-mono text-[8px] text-red-400 select-none sm:bottom-5 sm:right-5 sm:max-w-none sm:text-[9px]">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold">
                    <Gauge className="w-3.5 h-3.5 text-red-500" />
                    <span>VON MISES STRESS TEST</span>
                  </div>
                  <div className="flex gap-2.5 items-center">
                    <div className="w-2.5 h-20 bg-gradient-to-t from-blue-600 via-green-500 via-yellow-500 to-red-600 rounded-sm border border-white/10" />
                    <div className="flex flex-col justify-between h-20 text-[8px] text-slate-400">
                      <span>450 MPa (MAX STRESS)</span>
                      <span>280 MPa (YIELD limit)</span>
                      <span>0.1 MPa (MIN STRESS)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* HUD STATE OVERLAY MODE: G-code telemetry stream (CAM) */}
              {activePhase === "manufacturing" && (
                <div className="pointer-events-none absolute bottom-4 right-4 z-20 w-[calc(100%-2rem)] max-w-full rounded border border-emerald-500/20 bg-black/60 p-3 font-mono text-[8px] text-emerald-400 select-none backdrop-blur-sm sm:bottom-5 sm:right-5 sm:w-64 sm:text-[9px]">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold mb-2 pb-1 border-b border-emerald-500/20">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>G-CODE TELEMETRY STREAM</span>
                  </div>
                  <div className="space-y-1 text-emerald-500 text-[8px] leading-relaxed select-none">
                    {gcodeLines.map((line, i) => (
                      <div key={i} className="truncate">
                        {line}
                      </div>
                    ))}
                    {gcodeLines.length === 0 && (
                      <div className="text-slate-500">
                        WAITING FOR FEED CNC...
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Viewport Footer controls */}
            <div className="flex flex-col items-start justify-between gap-2 border-t border-white/10 bg-[#08080a] px-4 py-3 text-xs select-none sm:flex-row sm:items-center sm:px-5">
              <span className="font-mono text-[10px] text-slate-500 sm:text-xs">
                DRAG MOUSE OR SWIPE SCREEN LEFT/RIGHT TO ROTATE MODEL
              </span>
              <button
                onClick={() => setShowDragTip(true)}
                className="font-mono text-[10px] font-bold tracking-wider text-brand-cyan hover:underline"
              >
                RESET GUIDE
              </button>
            </div>
          </div>

          {/* CURRICULUM TIMELINE & DETAILS (Right Column - 5 Columns wide) */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* Timeline Selection Stack */}
            <div className="space-y-3">
              <span className="text-[10px] font-bold font-mono tracking-widest text-slate-500 uppercase block mb-1">
                Engineering Curriculum Stages
              </span>
              <div className="grid gap-2">
                {phases.map((phase) => {
                  const isActive = phase.id === activePhase;
                  return (
                    <button
                      key={phase.id}
                      onClick={() => setActivePhase(phase.id)}
                      className={`group flex items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-300 ${
                        isActive
                          ? "bg-white/5 border-brand-cyan shadow-[0_0_15px_rgba(6,182,212,0.05)]"
                          : "bg-transparent border-white/5 hover:bg-white/2 hover:border-white/10"
                      }`}
                    >
                      <div className="min-w-0">
                        <h4
                          className={`text-sm font-extrabold transition-colors ${
                            isActive
                              ? "text-brand-cyan"
                              : "text-white group-hover:text-brand-cyan"
                          }`}
                        >
                          {phase.title}
                        </h4>
                        <div className="flex gap-2 mt-1.5 flex-wrap">
                          {phase.software.map((sw) => (
                            <span
                              key={sw}
                              className="text-[9px] font-mono text-slate-400 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded"
                            >
                              {sw}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all ${
                          isActive
                            ? "border-brand-cyan bg-brand-cyan/10 text-brand-cyan"
                            : "border-white/10 text-slate-600 group-hover:border-white/30 group-hover:text-slate-400"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Stage Details Card */}
            <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/10 bg-[#08080a] p-5 shadow-xl sm:p-6">
              <div>
                <span className="text-[10px] font-mono font-bold text-brand-orange uppercase tracking-widest block mb-2">
                  Active Stage Objective
                </span>
                <h3 className="font-heading text-lg font-black text-white leading-snug">
                  {activePhaseData.objective}
                </h3>
                <p className="mt-3.5 text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                  {activePhaseData.details}
                </p>

                {/* Practical Outcomes Checklist */}
                <div className="mt-6">
                  <h5 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">
                    Course Syllabus Focus:
                  </h5>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {activePhaseData.checklist.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-slate-300"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Certification note at bottom */}
              <div className="mt-6 flex items-start gap-3.5 border-t border-white/5 pt-5 font-mono text-[10px] text-slate-500 select-none">
                <Database className="w-5 h-5 text-brand-orange shrink-0" />
                <span>
                  ALL EXERCISES ARE BUILT AROUND REAL-TIME INDUSTRIAL PROBLEMS
                  REPORTED IN THE BROCHURE.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
