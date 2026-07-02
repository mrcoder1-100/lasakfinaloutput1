"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import IntroScreen from "@/components/IntroScreen";
import GooeyNav from "@/components/GooeyNav";
import { GridTile } from "@/components/GridTile";
import { TriFoldModal } from "@/components/TriFoldModal";
import { objectives } from "@/data/objectives";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  Check,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

type Course = {
  title: string;
  category: string;
  duration: string;
  image: string;
  description: string;
  tools: string[];
  topics: string[];
  projects: string[];
};

const navItems = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "whychoose", label: "WHY CHOOSE" },
  { id: "courses", label: "COURSES" },
  { id: "placements", label: "PLACEMENTS" },
  { id: "contact", label: "CONTACT" },
];

const heroCourses = [
  "AutoCAD",
  "SolidWorks",
  "Creo",
  "CATIA",
  "NX CAD",
  "Inventor",
  "ANSYS",
  "HyperMesh",
  "ANSA",
  "CFD",
  "Wiring Harness",
  "MasterCAM",
  "NX CAM",
  "3D Printing",
];

const courses: Course[] = [
  {
    title: "AutoCAD",
    category: "Design Courses",
    duration: "30 Hrs",
    image: "/images/gear/12.jpg",
    description:
      "Professional 2D drafting, detailing, 3D modelling documentation, and machine drawing workflows.",
    tools: ["AutoCAD", "Blocks and Attributes", "Layouts and Plotting"],
    topics: [
      "Concept of graphical language",
      "Designing concepts",
      "Drawing settings",
      "Simple sketches: line, arc, circle, ellipse, polygon",
      "Part drawing",
      "Assembly drawing",
      "Complicated sketches",
      "Sectional and isometric views",
      "Tolerance concepts in machine drawing",
      "Text, annotations, and dimensions",
      "Blocks and attributes",
      "Linking, sharing, exporting, printing, and layout",
    ],
    projects: [
      "Part drawing documentation",
      "Assembly drawing sheet",
      "Sectional and isometric drawing set",
    ],
  },
  {
    title: "SolidWorks",
    category: "Design Courses",
    duration: "60 Hrs",
    image: "/images/gear/35.jpg",
    description:
      "Easy-to-use 3D mechanical CAD training for modelling, assemblies, drawings, and project work.",
    tools: [
      "SolidWorks",
      "Sheet Metal",
      "Surface",
      "Weldments",
      "Motion Simulation",
    ],
    topics: [
      "Sketch toolbar for 2D sketching",
      "Features toolbar for 3D modelling",
      "Heads-up view toolbar",
      "Sheet metal designing",
      "Surface",
      "Weldments",
      "Mould designing",
      "Assembly drawing",
      "Drawing",
      "Images to 3D model",
      "Introduction to motion simulation and process",
      "GD&T symbols",
    ],
    projects: [
      "Case studies from the brochure",
      "Assembly drawing project",
      "3D model from image reference",
    ],
  },
  {
    title: "Creo",
    category: "Design Courses",
    duration: "60 Hrs",
    image: "/images/gear/58.jpg",
    description:
      "PTC Creo product design training from initial concept through parametric 3D modelling.",
    tools: ["Creo Parametric", "Sheet Metal", "Surface Modelling", "Drafting"],
    topics: [
      "Concept of parametric 3D modelling",
      "Drawing settings",
      "Top-down and bottom-up design procedures",
      "Creating parts",
      "Assembly designing",
      "Sheet metal designing",
      "Surface modelling",
      "Drafting",
      "Photo-realistic images",
      "GD&T symbols",
    ],
    projects: [
      "Parametric part model",
      "Assembly design workflow",
      "Drafting and GD&T documentation",
    ],
  },
  {
    title: "CATIA",
    category: "Design Courses",
    duration: "65 Hrs",
    image: "/images/gear/74.jpg",
    description:
      "Process-centric CAD/CAM training for automotive, machinery, plant design, and shipbuilding workflows.",
    tools: ["CATIA", "Generative Shape Design", "Drafting"],
    topics: [
      "Concept of parametric 3D modelling",
      "Drawing settings",
      "Top-down and bottom-up design procedures",
      "Creating parts",
      "Assembly designing",
      "Sheet metal designing",
      "Surface modelling",
      "Drafting",
      "Photo-realistic images",
      "GD&T symbols",
    ],
    projects: [
      "Automotive component modelling",
      "Assembly design workflow",
      "Drafting and GD&T documentation",
    ],
  },
  {
    title: "NX CAD",
    category: "Design Courses",
    duration: "72 Hrs",
    image: "/images/gear/88.jpg",
    description:
      "NX training for beginners and experienced users who work with NX on a regular basis.",
    tools: ["NX CAD", "Assembly Modelling", "Surface Modelling", "Sheet Metal"],
    topics: [
      "Introduction",
      "Drawing sketches for solid models",
      "Geometric and dimensional sketch constraints",
      "Editing, extruding, and revolving sketches",
      "Datum plane coordinate system",
      "Advanced modelling tools I and II",
      "Editing features",
      "Assembly modelling I and II",
      "Surface modelling",
      "Advanced surface modelling",
      "Drawing view generation and dimensioning",
      "Sheet metal",
      "Introduction to mechatronics concept design",
      "GD&T symbols",
    ],
    projects: [
      "Solid model sketch workflow",
      "Assembly modelling project",
      "Drawing view and dimensioning sheet",
    ],
  },
  {
    title: "Autodesk Inventor",
    category: "Design Courses",
    duration: "70 Hrs",
    image: "/images/gear/102.jpg",
    description:
      "Mechanical CAD training for creating, analyzing, and documenting mechanical designs.",
    tools: [
      "Autodesk Inventor",
      "Sheet Metal",
      "Projection Drawing",
      "Motion Simulation",
    ],
    topics: [
      "Sketch toolbar for 2D sketching",
      "Features toolbar for 3D modelling",
      "Heads-up view toolbar",
      "Sheet metal designing",
      "Assembly drawing",
      "Drawing",
      "Projection drawing",
      "Introduction to motion simulation and process",
      "Case studies and projects",
      "GD&T symbols",
    ],
    projects: [
      "2D sketch to 3D model",
      "Assembly drawing",
      "Motion simulation introduction project",
    ],
  },
  {
    title: "ANSYS",
    category: "Analysis Courses",
    duration: "145 Hrs",
    image: "/images/gear/118.jpg",
    description:
      "Finite element analysis training for structural and thermal simulation, design validation, and optimization.",
    tools: ["ANSYS", "Meshing", "FEA Workflow"],
    topics: [
      "Concept of FEA",
      "The GUI",
      "Graphics and picking",
      "Database and files",
      "Introduction of ANSYS",
      "Basics of meshing with ANSYS",
      "Nodes and element types for structural and thermal analysis",
      "Linear static analysis",
      "Non-linear static analysis",
      "Modal analysis",
      "Buckling analysis",
      "Dynamic analysis",
      "FEM case studies",
      "Industry problems",
    ],
    projects: [
      "Structural response study",
      "Thermal analysis model",
      "FEM case study and industry problem",
    ],
  },
  {
    title: "HyperMesh",
    category: "Analysis Courses",
    duration: "145 Hrs",
    image: "/images/gear/130.jpg",
    description:
      "CAD-to-FEA pre-processing training for meshing, connectors, simulation setup, and design response study.",
    tools: ["HyperMesh", "FEA Pre-processing", "1D/2D/3D Meshing"],
    topics: [
      "Concept of FEA",
      "The GUI",
      "Graphics and picking",
      "Database and files",
      "Introduction of HyperMesh",
      "Basics of meshing with HyperMesh",
      "Nodes and element types for structural and thermal analysis",
      "1D, 2D, and 3D meshing",
      "Pre-processing",
      "Connectors",
      "Linear static analysis",
      "Non-linear static analysis",
      "FEM case studies",
      "Industry problems",
    ],
    projects: [
      "CAD model preparation",
      "Meshed component model",
      "Industry FEA problem",
    ],
  },
  {
    title: "ANSA",
    category: "Analysis Courses",
    duration: "125 Hrs",
    image: "/images/gear/145.jpg",
    description:
      "Specialized pre-processing for CFD and FEA: cleanup, healing, meshing, and assembly connections.",
    tools: ["ANSA", "CAD Translators", "Surface and Volume Mesh"],
    topics: [
      "Introduction",
      "Theory of FEA",
      "Basics of the ANSA GUI",
      "Translator settings",
      "CAD geometry cleanup and healing",
      "Surface and volume mesh creation",
      "1D meshing: rod, bar, rigids, RBE3",
      "2D meshing and industry guidelines",
      "3D tetra and hexa meshing",
      "Quality checks and quality parameters",
      "Assembly connections: spot welds, seam welds, bolted connection, adhesives",
    ],
    projects: [
      "CAD cleanup project",
      "Surface and volume mesh project",
      "Assembly connection setup",
    ],
  },
  {
    title: "CFD",
    category: "Analysis Courses",
    duration: "115 Hrs",
    image: "/images/gear/158.jpg",
    description:
      "Computational fluid dynamics training for fluid flow, heat transfer, turbulence, and case studies.",
    tools: ["ANSYS Fluent", "Mesh Generation", "CFD Post-processing"],
    topics: [
      "Introduction to CFD",
      "Basic fluid flow and CFD",
      "ANSYS Fluent and mesh generation",
      "Materials",
      "Boundary condition setup",
      "Cell zones: fluid and solid",
      "Porous media",
      "Solver theory and solver settings",
      "Convergence and accuracy",
      "Unsteady flow modelling",
      "Pressure and velocity fluid flow modelling",
      "Turbulence modelling",
      "Aerodynamics modelling",
      "Turbo machinery",
      "Heat transfer modelling",
      "Transient flow modelling",
      "Post processing and case studies",
    ],
    projects: [
      "Transient compressible flow through a nozzle diffuser",
      "Cyclone separator and airfoil",
      "Centrifugal pump and race car design",
      "Manifold flow analysis",
      "Axial fan simulation",
    ],
  },
  {
    title: "Wiring Harness CATIA",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/170.jpg",
    description:
      "CATIA V5 electrical harness training for automotive and electrical pathway routing designs.",
    tools: [
      "CATIA V5 Electrical Harness",
      "Electrical Assembly Design Workbench",
    ],
    topics: [
      "Introduction",
      "Connectors and Components Placement",
      "Wire Bundle Definition & Routing",
      "Electrical part design library",
      "Electrical assembly design workbench",
      "CATIA V5 electrical harness assembly workbench",
      "Electrical components and materials for automotive harnesses",
    ],
    projects: [
      "Harness layout from scratch",
      "Electrical harness assembly workbench",
      "Industrial job experience project and advice",
    ],
  },
  {
    title: "Wiring Harness Creo",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/180.jpg",
    description:
      "Creo Parametric wiring harness training for heavy vehicles and motorsport electrical packaging.",
    tools: ["Creo Electrical Harness Routing", "Cabling Workbench"],
    topics: [
      "Introduction to Cabling in Creo",
      "Creo electrical harness assembly workbench",
      "Routing Wires and Cables",
      "Motorsport and Formula One harness materials",
      "Creating cabling flat states & manufacturing documentation",
    ],
    projects: [
      "Motorsport wiring routing",
      "Harness layout from schematic",
      "Industrial job experience project and advice",
    ],
  },
  {
    title: "MasterCAM",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/184.jpg",
    description:
      "CAD/CAM training for 2D and 3D design, complex geometry, milling operations, and G-code generation.",
    tools: ["MasterCAM Design", "CAD/CAM Workflow", "G-code and M-code"],
    topics: [
      "Introduction",
      "Geometry creation",
      "Geometry modification",
      "Solid creation",
      "Solid modification",
      "Milling operation",
      "Blank and tool creation",
      "Cut levels option",
      "Generate G-code and M-code",
      "Multi-axis operation",
    ],
    projects: [
      "Geometry creation and modification",
      "Milling operation setup",
      "G-code and M-code generation",
    ],
  },
  {
    title: "NX CAM",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/194.jpg",
    description:
      "Siemens NX CAM training for a unified design-to-manufacturing workflow.",
    tools: ["NX CAM", "NX CAD Integration", "G-code and M-code"],
    topics: [
      "Introduction",
      "Geometry creation",
      "Geometry modification",
      "Solid creation",
      "Solid modification",
      "3-axis milling operation",
      "Cutting parameters and non-cutting moves",
      "Blank and tool creation",
      "Cut levels option",
      "Generate G-code and M-code",
      "Multi-axis operation",
    ],
    projects: [
      "3-axis milling program",
      "Tool and blank setup",
      "Manufacturing output generation",
    ],
  },
  {
    title: "3D Printing",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/200.jpg",
    description:
      "Additive manufacturing workflow from CAD preparation to print settings and finishing.",
    tools: ["Simplify3D", "Tinkercad", "Cura", "Slicer Settings"],
    topics: [
      "Introduction",
      "Types of 3D printers",
      "Types of filaments",
      "Slicing",
      "Slicer settings",
      "Simplify3D for 3D printing",
      "Tinkercad for 3D printing",
      "Cura for 3D printing",
      "Materials for 3D printing",
      "Printing your design",
      "Finishing your 3D prints",
      "Cost estimation for 3D printed parts",
      "3D printing resources",
      "Challenges in manufacturing",
    ],
    projects: [
      "Print-ready digital model",
      "Sliced 3D printing setup",
      "Finished 3D printed part costing",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeObjective, setActiveObjective] = useState<
    (typeof objectives)[number] | null
  >(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, -80]);
  const videoScale = useTransform(scrollY, [0, 700], [1.28, 1.42]);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Set video speed on load and control playback based on intro screen state
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 0.85; // Slightly faster speed

    if (showIntro) {
      video.pause();
      if (video.readyState >= 1) {
        video.currentTime = 0;
      }
    } else {
      if (video.readyState >= 1) {
        video.currentTime = 0;
      }
      video.play().catch((err) => {
        console.log("Background video play error:", err);
      });
    }
  }, [showIntro]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const navItemsWithHref = navItems.map((item) => ({
    label: item.label,
    href: `#${item.id}`,
  }));

  const handlePillNavClick = (index: number) => {
    const id = navItems[index].id;
    scrollToSection(id);
  };

  const currentActiveIndex = navItems.findIndex(
    (item) => item.id === activeSection,
  );

  return (
    <>
      {showIntro && <IntroScreen onComplete={() => setShowIntro(false)} />}

      <main className="min-h-screen bg-white text-[#111111]">
        {/* Gooey Navigation Bar */}
        <header className="fixed left-0 right-0 top-0 z-50 border-b border-lasak-steel bg-white backdrop-blur-xl">
          <div className="flex items-center justify-between px-4 py-1 sm:px-5">
            <button
              onClick={() => scrollToSection("home")}
              className="flex items-center bg-white"
            >
              <div className="relative h-10 w-[152px] sm:h-12 sm:w-[192px] lg:h-14 lg:w-[234px]">
                <Image
                  src="/branding/lasak-edu-logo.jpeg"
                  alt="LASAK EDU logo"
                  fill
                  priority
                  className="object-contain object-left"
                  sizes="(max-width: 640px) 150px, (max-width: 1024px) 190px, 230px"
                />
              </div>
            </button>

            {/* Desktop Gooey Nav */}
            <div
              className="hidden lg:block"
              style={{ height: "60px", position: "relative" }}
            >
              <GooeyNav
                items={navItemsWithHref}
                activeIndex={Math.max(currentActiveIndex, 0)}
                initialActiveIndex={0}
                particleCount={24}
                particleDistances={[170, 40]}
                particleR={170}
                animationTime={360}
                timeVariance={120}
                colors={[1, 2, 3, 1, 2, 3, 1, 4]}
                onItemClick={handlePillNavClick}
              />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-md border border-lasak-steel p-2 text-lasak-navy lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </header>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-lasak-navy text-white"
            >
              <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
                <div className="relative h-10 w-[160px] sm:w-[192px]">
                  <Image
                    src="/branding/lasak-edu-logo.jpeg"
                    alt="LASAK EDU logo"
                    fill
                    priority
                    className="object-contain object-left brightness-[1.08]"
                    sizes="(max-width: 640px) 150px, 180px"
                  />
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="grid gap-1 p-5">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center justify-between border-b border-white/10 py-4 text-left font-heading text-xl font-extrabold sm:py-5 sm:text-2xl"
                  >
                    {item.label}
                    <ChevronRight className="h-5 w-5" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pt-20">
          <section
            id="home"
            className="relative min-h-[100svh] overflow-hidden bg-white"
          >
            <motion.video
              ref={videoRef}
              style={{ scale: videoScale }}
              className="absolute inset-0 h-full w-full object-cover"
              src="/videos/gear.mp4"
              muted
              playsInline
              preload="auto"
              aria-label="Cinematic spinning mechanical gear"
            />
            <div className="absolute inset-0 lasak-hero-mask" />
            <div className="absolute inset-0 engineering-grid opacity-40" />

            <motion.div
              style={{ y: heroY }}
              className="relative z-10 flex min-h-[calc(100svh-4.25rem)] items-center px-4 pt-12 pb-14 sm:min-h-screen sm:px-10 sm:pt-20 lg:px-16"
            >
              <div className="max-w-4xl">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.7 }}
                  className="mb-5 inline-flex max-w-full items-center gap-2 border border-lasak-navy/20 bg-white/75 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-lasak-navy backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.28em]"
                >
                  <Sparkles className="h-4 w-4" />
                  Certified Mechanical Engineering Training
                </motion.div>
                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.8, delay: 0.08 }}
                  className="font-heading text-[3.3rem] font-black leading-[0.9] tracking-normal text-lasak-navy sm:text-6xl sm:leading-[0.95] xl:text-8xl"
                >
                  BECOME A CERTIFIED DESIGN ENGINEER
                </motion.h1>
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.8, delay: 0.16 }}
                  className="mt-5 max-w-2xl text-base font-medium leading-7 text-slate-700 sm:mt-6 sm:text-2xl sm:leading-8"
                >
                  Mechanical Design & Analysis Training built around industrial
                  CAD workflows, simulation validation, manufacturing projects,
                  and placement preparation.
                </motion.p>
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.8, delay: 0.24 }}
                  className="mt-8 flex flex-wrap gap-2"
                >
                  {heroCourses.map((course) => (
                    <span
                      key={course}
                      className="border border-lasak-steel bg-white/82 px-3 py-2 text-[11px] font-semibold text-lasak-navy shadow-sm backdrop-blur sm:text-xs"
                    >
                      {course}
                    </span>
                  ))}
                </motion.div>
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.8, delay: 0.32 }}
                  className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row"
                >
                  <button
                    onClick={() => scrollToSection("courses")}
                    className="inline-flex w-full items-center justify-center gap-2 bg-lasak-navy px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-lasak-blue sm:w-auto"
                  >
                    Explore Courses <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="inline-flex w-full items-center justify-center gap-2 border border-lasak-navy bg-white/85 px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-lasak-navy transition hover:bg-lasak-light sm:w-auto"
                  >
                    Contact Us
                  </button>
                </motion.div>
              </div>
            </motion.div>

            <div className="relative z-20 grid grid-cols-2 border-y border-lasak-steel bg-white/94 backdrop-blur md:grid-cols-4">
              {[
                "14+ Career Courses",
                "100% Placement Guarantee",
                "ISO 9001 Certified Lab",
                "IAF / EIAC / LMS Accredited",
              ].map((stat) => (
                <div
                  key={stat}
                  className="border-lasak-steel p-4 text-center even:border-l md:border-r md:p-6"
                >
                  <p className="font-heading text-sm font-black text-lasak-navy sm:text-base lg:text-lg">
                    {stat}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="about" className="bg-white">
            <iframe
              title="About LASAK EDU"
              src="/about-us/gallery.html"
              className="block h-[100svh] min-h-[760px] w-full border-0"
              loading="lazy"
            />
          </section>

          <section id="whychoose" className="relative z-10 bg-white">
            <iframe
              title="Why Choose LASAK EDU"
              src="/whychoosejack/index.html"
              className="block min-h-[1600px] md:min-h-[1200px] w-full border-0"
              scrolling="no"
              loading="lazy"
              onLoad={(event) => {
                const iframe = event.currentTarget;
                const updateHeight = () => {
                  try {
                    const doc = iframe.contentWindow?.document;
                    if (!doc) return;
                    const body = doc.body;
                    const html = doc.documentElement;
                    const height = Math.max(
                      body?.scrollHeight || 0,
                      body?.offsetHeight || 0,
                      html?.clientHeight || 0,
                      html?.scrollHeight || 0,
                      html?.offsetHeight || 0,
                    );
                    if (height && height > 0) {
                      iframe.style.height = `${height + 100}px`;
                    }
                  } catch (e) {
                    console.error("Iframe height calculation failed:", e);
                  }
                };
                updateHeight();

                try {
                  const doc = iframe.contentWindow?.document;
                  if (doc && typeof ResizeObserver !== "undefined") {
                    const observer = new ResizeObserver(() => {
                      updateHeight();
                    });
                    observer.observe(doc.body);
                  }
                } catch (e) {
                  console.error("ResizeObserver initialization failed:", e);
                }

                setTimeout(updateHeight, 500);
                setTimeout(updateHeight, 1500);
                setTimeout(updateHeight, 3000);
              }}
            />
          </section>

          <section
            id="courses"
            className="bg-lasak-light px-5 pt-24 pb-12 sm:px-10 lg:px-16"
          >
            <div style={{ textAlign: "center", marginBottom: "5rem" }}>
              <h1
                className="hero-title font-heading"
                style={{
                  fontSize: "4rem",
                  marginBottom: "1.5rem",
                  fontWeight: "900",
                  letterSpacing: "-1px",
                }}
              >
                Course <span>Objectives</span>
              </h1>
              <p
                className="hero-subtitle"
                style={{
                  maxWidth: "800px",
                  margin: "0 auto",
                  fontSize: "1.15rem",
                  color: "var(--text-secondary)",
                  lineHeight: "1.6",
                }}
              >
                Explore our advanced mechanical engineering, analysis, and
                design courses.
              </p>
            </div>

            <div className="courses-grid">
              {objectives.map((course, index) => (
                <GridTile
                  key={index}
                  course={course}
                  onClick={() => setActiveObjective(course)}
                />
              ))}
            </div>
          </section>

          <section
            id="recruiters"
            className="relative overflow-hidden bg-white pt-0 pb-0"
          >
            <iframe
              title="OUR PRESTIGIOUS RECRUITERS"
              src="/lasakjackcompany/index.html"
              className="block w-full border-0"
              style={{ minHeight: "880px" }}
              scrolling="no"
              loading="lazy"
              onLoad={(event) => {
                const iframe = event.currentTarget;
                const updateHeight = () => {
                  try {
                    const height =
                      iframe.contentWindow?.document.documentElement
                        .scrollHeight;
                    if (height && height > 0) {
                      iframe.style.height = `${height + 80}px`;
                    }
                  } catch (e) {
                    console.error("Iframe height calculation failed:", e);
                  }
                };
                updateHeight();
                // Double check after a short delay for dynamic content
                setTimeout(updateHeight, 500);
                // Fallback for slower images
                setTimeout(updateHeight, 2000);
              }}
            />
          </section>

          <section
            id="placements"
            className="relative overflow-hidden bg-white pt-0 pb-0"
          >
            <iframe
              title="LASAK EDU Placements"
              src="/mechhar1/achievers.html"
              className="block min-h-[2000px] w-full border-0"
              scrolling="no"
              loading="lazy"
              onLoad={(event) => {
                const iframe = event.currentTarget;
                const updateHeight = () => {
                  try {
                    const height =
                      iframe.contentWindow?.document.documentElement
                        .scrollHeight;
                    if (height && height > 0) {
                      iframe.style.height = `${height + 20}px`;
                    }
                  } catch (e) {
                    console.error("Iframe height calculation failed:", e);
                  }
                };
                updateHeight();
                setTimeout(updateHeight, 500);
                setTimeout(updateHeight, 2000);
              }}
            />
          </section>

          <section
            id="contact"
            className="bg-white px-5 pt-8 pb-24 sm:px-10 lg:px-16"
          >
            <div className="grid gap-12 xl:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-lasak-navy">
                  Contact
                </p>
                <h2 className="mt-4 font-heading text-4xl font-black leading-tight text-lasak-navy sm:text-5xl">
                  LASAK EDU
                </h2>
                <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                  Talk to the training team about course selection, class
                  timing, project expectations, and placement preparation.
                </p>
                <div className="mt-10 grid gap-4">
                  <ContactLine
                    icon={Phone}
                    label="Phone"
                    value="+91 7418 732 525"
                  />
                  <ContactLine
                    icon={Mail}
                    label="Email"
                    value="info@lasakedu.in"
                  />
                  <ContactLine
                    icon={Building2}
                    label="Social"
                    value={
                      <span className="flex flex-wrap gap-x-2">
                        <a
                          href="https://www.linkedin.com/in/lasak-edu/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-lasak-navy hover:underline transition-colors font-medium"
                        >
                          LinkedIn
                        </a>
                        <span>/</span>
                        <a
                          href="https://www.instagram.com/lasak_edu/?next=%2F&hl=en"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-lasak-navy hover:underline transition-colors font-medium"
                        >
                          Instagram
                        </a>
                        <span>/</span>
                        <a
                          href="https://www.facebook.com/lasaktechnoinstitute"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-lasak-navy hover:underline transition-colors font-medium"
                        >
                          Facebook
                        </a>
                        <span>/</span>
                        <a
                          href="https://www.youtube.com/@lasakedu"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-lasak-navy hover:underline transition-colors font-medium"
                        >
                          YouTube
                        </a>
                      </span>
                    }
                  />
                  <ContactLine
                    icon={MapPin}
                    label="Address"
                    value="11A, STV Nagar, Peelamedu, Nava India Signal, Coimbatore - 641004"
                  />
                </div>
              </div>

              <form className="border border-lasak-steel bg-lasak-light p-6 sm:p-8">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Name" placeholder="Your name" />
                  <Field label="Phone" placeholder="+91" />
                  <Field
                    label="Email"
                    placeholder="you@example.com"
                    type="email"
                  />
                  <label className="grid gap-2 text-sm font-semibold text-lasak-navy">
                    Course Interested
                    <select className="h-12 border border-lasak-steel bg-white px-4 text-slate-700 outline-none focus:border-lasak-navy">
                      {courses.map((course) => (
                        <option key={course.title}>{course.title}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="mt-5 grid gap-2 text-sm font-semibold text-lasak-navy">
                  Message
                  <textarea
                    rows={6}
                    placeholder="Tell us your current background and preferred timing"
                    className="resize-none border border-lasak-steel bg-white p-4 text-slate-700 outline-none focus:border-lasak-navy"
                  />
                </label>
                <button
                  type="button"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-lasak-navy px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-lasak-blue sm:w-auto"
                >
                  Submit Button <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </section>
        </div>

        <AnimatePresence>
          {activeObjective && (
            <TriFoldModal
              course={activeObjective}
              onClose={() => setActiveObjective(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedCourse && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] flex items-center justify-center bg-[#111111]/70 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ y: 30, scale: 0.98 }}
                animate={{ y: 0, scale: 1 }}
                exit={{ y: 30, scale: 0.98 }}
                className="max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-white shadow-2xl"
              >
                <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-lasak-steel bg-white p-4 sm:items-center sm:p-5">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
                      {selectedCourse.category}
                    </p>
                    <h3 className="font-heading text-2xl font-black text-lasak-navy sm:text-3xl">
                      {selectedCourse.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="shrink-0 rounded-md border border-lasak-steel p-2 text-lasak-navy"
                    aria-label="Close course modal"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
                  <Image
                    src={selectedCourse.image}
                    alt={`${selectedCourse.title} syllabus visual`}
                    width={900}
                    height={900}
                    className="h-full min-h-60 w-full object-cover sm:min-h-80"
                  />
                  <div>
                    <p className="text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                      {selectedCourse.description}
                    </p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <InfoPanel
                        icon={CalendarClock}
                        label="Duration"
                        value={selectedCourse.duration}
                      />
                      <InfoPanel
                        icon={BriefcaseBusiness}
                        label="Projects Included"
                        value={`${selectedCourse.projects.length} practical projects`}
                      />
                    </div>
                    <SyllabusBlock
                      title="Tools Used"
                      items={selectedCourse.tools}
                    />
                    <SyllabusBlock
                      title="Topics Covered"
                      items={selectedCourse.topics}
                    />
                    <SyllabusBlock
                      title="Projects Included"
                      items={selectedCourse.projects}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}

function ContactLine({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 border border-lasak-steel bg-lasak-light p-5">
      <Icon className="mt-1 h-5 w-5 shrink-0 text-lasak-navy" />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lasak-navy">
          {label}
        </p>
        <div className="mt-1 break-words text-slate-700">{value}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-lasak-navy">
      {label}
      <input
        type={type}
        placeholder={placeholder}
        className="h-12 border border-lasak-steel bg-white px-4 text-slate-700 outline-none focus:border-lasak-navy"
      />
    </label>
  );
}

function InfoPanel({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="border border-lasak-steel bg-lasak-light p-4">
      <Icon className="mb-4 h-5 w-5 text-lasak-navy" />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 font-heading text-lg font-black text-lasak-navy sm:text-xl">
        {value}
      </p>
    </div>
  );
}

function SyllabusBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-7">
      <h4 className="font-heading text-xl font-black text-lasak-navy">
        {title}
      </h4>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <span
            key={item}
            className="flex items-center gap-2 bg-lasak-light px-3 py-2 text-sm text-slate-700"
          >
            <Check className="h-4 w-4 shrink-0 text-lasak-navy" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
