import { PencilRuler, Box, Hexagon, Plane, Monitor, Wrench, Cpu, Code, Wind, Target, Zap, PenTool, Settings, Layers, Printer } from 'lucide-react';

export const objectives = [
  {
    "name": "AUTOCAD",
    "duration": "30 Hrs",
    icon: <PencilRuler size={28} />,
    "tags": [
      "Drafting",
      "2D & 3D Design"
    ],
    "objective": "The software of the professional choice in 2D drafting & detailing and in 3D modelling. AutoCAD delivers the speed, power, and flexibility needed to take their documentation and design further.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Concept of graphical language",
          "Designing concepts",
          "Drawing settings",
          "Drawing simple sketches (Line, Arc, Circle, Ellipse, Polygon etc...)"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Part drawing",
          "Assemble drawing",
          "Drawing complicated sketches",
          "Developing sectional and isometric views",
          "Concept of tolerance in machine drawing"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Creating texts, adding Annotations and Dimensions to the drawings",
          "Working with Blocks and Attributes",
          "Linking, sharing and exporting",
          "Printing and layout",
          "Designing tips and tracks"
        ]
      }
    ]
  },
  {
    "name": "SOLIDWORKS",
    "duration": "60 Hrs",
    icon: <Box size={28} />,
    "tags": [
      "3D CAD",
      "Solid Modeling"
    ],
    "objective": "SolidWorks is an easy to use 3D mechanical CAD program that runs on Microsoft Windows and is being developed by Dassault Systems SolidWorks Corp.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Sketch tool bar (2D sketching)",
          "Features tool bar (3D modelling)",
          "Solid works heads up view toolbar"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Sheet metal designing",
          "Surface",
          "Weldments",
          "Mould Designing",
          "Assembly drawing"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Drawing",
          "Images to 3D model",
          "Introduction to motion simulation and process",
          "Case studies and projects",
          "GD&T Symbols"
        ]
      }
    ]
  },
  {
    "name": "CREO",
    "duration": "60 Hrs",
    icon: <Hexagon size={28} />,
    "tags": [
      "Parametric",
      "Product Design"
    ],
    "objective": "Creo is a powerful 3D computer-aided design (CAD) software program developed by PTC specifically for product design used by engineers in various industries. It's known for its ability to take a product from its initial concept.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Concept of parametric 3D modelling",
          "Drawing settings",
          "Different types of designing procedures (top down & bottom up)"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Creating parts",
          "Assembly designing",
          "Sheet metal designing",
          "Surface modelling"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Drafting",
          "Making photo realistic images",
          "GD&T Symbols"
        ]
      }
    ]
  },
  {
    "name": "CATIA",
    "duration": "65 Hrs",
    icon: <Plane size={28} />,
    "tags": [
      "CAD/CAM",
      "Complex Surfaces"
    ],
    "objective": "A process-centric CAD/CAM software solution marketed exclusively by IBM and developed by Dassault Systems. CATIA is the software of choice for a wide variety of applications ranging from consumer goods and machinery to plant design and shipbuilding.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Concept of parametric 3D modelling",
          "Drawing settings",
          "Different types of designing procedures (top down & bottom up)"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Creating parts",
          "Assembly designing",
          "Sheet metal designing",
          "Surface modelling"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Drafting",
          "Making photo realistic images",
          "GD&T Symbols"
        ]
      }
    ]
  },
  {
    "name": "NXCAD",
    "duration": "72 Hrs",
    icon: <Monitor size={28} />,
    "tags": [
      "3D Modeling",
      "Mechatronics"
    ],
    "objective": "The course aims the needs of students who will be using NX on a regular basis. In consideration of the beginner level and experienced, the pace and topics have been carefully planned.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Introduction",
          "Drawing sketches for solid models",
          "Adding geometric and dimensional constraints to sketches",
          "Editing, extruding and revolving sketches"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Working with datum plane coordinate system",
          "Advance modelling tools- i",
          "Advance modelling tools- ii",
          "Editing features and advanced modelling tools",
          "Assembly modelling-i",
          "Assembly modelling-ii"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Surface modelling",
          "Advanced surface modelling",
          "Generating, editing and dimensioning the drawing views",
          "Sheet metal",
          "Introduction to Mechatronics concept design",
          "GD&T Symbols"
        ]
      }
    ]
  },
  {
    "name": "AUTODESK INVENTOR",
    "duration": "70 Hrs",
    icon: <Wrench size={28} />,
    "tags": [
      "Mechanical",
      "Simulation"
    ],
    "objective": "Autodesk Inventor is another industry-leading 3D computer-aided design (CAD) software program similar to Creo. It caters specifically to mechanical engineers and focuses on creating, analyzing, and documenting mechanical designs.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Sketch tool bar (2D sketching)",
          "Features tool bar (3D modelling)",
          "heads up view toolbar"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Sheet metal designing",
          "Assembly drawing",
          "Drawing"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Projection Drawing",
          "Introduction to motion simulation and process",
          "Case studies and projects",
          "GD&T Symbols"
        ]
      }
    ]
  },
  {
    "name": "ANSYS",
    "duration": "145 Hrs",
    icon: <Cpu size={28} />,
    "tags": [
      "FEA",
      "Analysis"
    ],
    "objective": "ANSYS is a finite element analysis software enabling engineers to: 1. Build computer models or transfer CAD models. 2. Apply operating loads. 3. Study physical responses like stress levels or electromagnetic fields. 4. Optimise a design early to reduce costs. 5. Do prototype testing in virtual environments.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Concept of FEA?",
          "The GUI",
          "Graphics and Picking",
          "The database and files",
          "Introduction of ANSYS"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Basics of Meshing with ANSYS",
          "Nodes & Element types- Structural and thermal analysis",
          "Linear Static Analysis",
          "Non-Linear static Analysis"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Modal Analysis",
          "Buckling Analysis",
          "Dynamic Analysis",
          "FEM case Studies",
          "Industry problems"
        ]
      }
    ]
  },
  {
    "name": "HYPERMESH",
    "duration": "145 Hrs",
    icon: <Code size={28} />,
    "tags": [
      "Meshing",
      "Pre-Processing"
    ],
    "objective": "Hypermesh shines in preparing CAD models for FEA. It imports 3D geometry from design software like Creo or Inventor to build computer models, apply loads, study responses, optimise designs, and perform virtual prototype testing.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Concept of FEA?",
          "The GUI",
          "Graphics and Picking",
          "The database and files",
          "Introduction of HYPERMESH"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Basics of Meshing with HYPERMESH",
          "Nodes & Element types- Structural and thermal analysis",
          "1D,2D,3D Meshing",
          "Pre-Processing",
          "Connectors"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Linear Static Analysis",
          "Non-Linear static Analysis",
          "FEM case Studies",
          "Industry problems"
        ]
      }
    ]
  },
  {
    "name": "COMPUTATIONAL FLUID DYNAMICS (CFD)",
    "duration": "125 Hrs",
    icon: <Wind size={28} />,
    "tags": [
      "Fluids",
      "Simulation"
    ],
    "objective": "CFD is a powerful tool used by engineers and scientists to analyze the behavior of fluids (liquids and gases). These programs use advanced mathematical equations and computer processing to simulate how fluids flow, interact with objects, and transfer heat.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Introduction to CFD",
          "Basic fluid flow and CFD",
          "Introduction to Ansys Fluent and Mesh Generations",
          "Materials",
          "Boundary condition setup"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Cell zones – fluid / solid",
          "Porous media",
          "General guidelines",
          "Different boundary conditions",
          "Solver theory & Solver settings",
          "Setting solver parameters",
          "Convergence & Accuracy",
          "Unsteady flow modeling",
          "Available solvers"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Fluid Flow Modeling (Pressure & Velocity)",
          "Turbulence Modeling",
          "Aerodynamics Modeling",
          "Turbo Machinery",
          "Heat transfer Modeling",
          "Transient Flow Modeling",
          "Convergence settings and monitoring",
          "Post processing & Case Studies",
          "Transient Compressible Flow through a Nozzle",
          "Diffuser",
          "Cyclone Separator & Airfoil",
          "Centrifugal Pump & Race Car Design",
          "Manifold Flow Analysis",
          "Axial Fan Simulation"
        ]
      }
    ]
  },
  {
    "name": "ANSA",
    "duration": "115 Hrs",
    icon: <Target size={28} />,
    "tags": [
      "Pre-Processing",
      "CFD/FEA"
    ],
    "objective": "ANSA isn't exactly a CFD analyzing software itself, but rather a specialized pre-processing tool that prepares data for CFD simulations and other engineering tasks like finite element analysis (FEA). Think of it as the pre-game warm-up for your analysis software.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Introduction",
          "Theory of FEA",
          "Basics of the ANSA GUI",
          "Importance of proper translator settings"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Clean up and healing of CAD geometry",
          "Surface and volume mesh creation for simulation purposes",
          "1D Meshing - Rod, Bar, Rigids, RBE3",
          "2D Meshing and industry guidelines"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "3D Meshing - Tetra meshing algorithms and hexa meshing",
          "Quality checks and Quality Parameters",
          "Assembly Connections - Spot welds, Seam welds, Bolted Connection, Adhesives"
        ]
      }
    ]
  },
  {
    "name": "WIRING HARNESS CATIA",
    "duration": "45 Hrs",
    icon: <Zap size={28} />,
    "tags": [
      "Electrical",
      "Routing"
    ],
    "objective": "Creating a wiring harness in CATIA V5 involves defining the electrical pathways for a product. It's not just about drawing wires, but creating a digital representation of the entire assembly to help engineers design efficient electrical systems for products like cars and airplanes.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Introduction",
          "Connectors",
          "Component",
          "Wires"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Electrical Components and Materials for Motor Sport and Formula One Harnesses",
          "Electrical part design library",
          "Electrical assembly design workbench"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Catia V5 Electrical Harness Assembly Workbench",
          "Electrical Components and Materials for Automotive Harnesses",
          "Projects made from scratch with Industrial Job Experience and Advice"
        ]
      }
    ]
  },
  {
    "name": "WIRING HARNESS CREO",
    "duration": "45 Hrs",
    icon: <PenTool size={28} />,
    "tags": [
      "Electrical",
      "Heavy Vehicles"
    ],
    "objective": "Creating a wiring harness in CREO involves defining the electrical pathways for a product. It's not just about drawing wires, but creating a digital representation of the entire assembly to design efficient electrical systems for Heavy load vehicles.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Introduction",
          "Connectors",
          "Component",
          "Wires"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Electrical Components and Materials for Motor Sport and Formula One Harnesses",
          "Electrical part design library",
          "Electrical assembly design workbench"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Creo Electrical Harness Assembly Workbench",
          "Electrical Components and Materials for Automotive Harnesses",
          "Projects made from scratch with Industrial Job Experience and Advice"
        ]
      }
    ]
  },
  {
    "name": "MASTERCAM",
    "duration": "60 Hrs",
    icon: <Settings size={28} />,
    "tags": [
      "CAM",
      "Milling"
    ],
    "objective": "Mastercam Design is a software program used for creating two-dimensional (2D) and three-dimensional (3D) computer-aided design (CAD) models. It's known for its ability to handle complex designs and for being easy to learn and use.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Introduction",
          "Geometry Creation",
          "Geometry Modification"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Solid Creation",
          "Solid Modification",
          "Milling Operation"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Blank & Tool Creation and Cut levels option",
          "Generate (G - Code and M - code)",
          "Multi Axis Operation"
        ]
      }
    ]
  },
  {
    "name": "NXCAM",
    "duration": "45 Hrs",
    icon: <Layers size={28} />,
    "tags": [
      "CAM",
      "Manufacturing"
    ],
    "objective": "Streamlining Manufacturing from Design to Production. NXCAM is a powerful CAM software solution from Siemens PLM. It integrates seamlessly with NX CAD software, creating a unified environment for both design and manufacturing processes.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Introduction",
          "Geometry Creation",
          "Geometry Modification"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Solid Creation",
          "Solid Modification",
          "Milling Operation 3 Axis"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Cutting Parameters & Non-Cutting Moves",
          "Blank & Tool Creation and Cut levels option",
          "Generate (G - Code and M - code)",
          "Multi Axis Operation"
        ]
      }
    ]
  },
  {
    "name": "3D PRINTING",
    "duration": "45 Hrs",
    icon: <Printer size={28} />,
    "tags": [
      "Additive Mfg",
      "Slicing"
    ],
    "objective": "3D Printing Design software is a broad term encompassing a variety of programs used to create digital models specifically for 3D printing.",
    "phases": [
      {
        "title": "Foundations & Environment",
        "items": [
          "Introduction",
          "Types of 3D Printers",
          "Types of Filaments",
          "Slicing",
          "Slicer Settings"
        ]
      },
      {
        "title": "Core Engineering & Modeling",
        "items": [
          "Simplify 3D for 3D Printing",
          "Tinkercad for 3D Printing",
          "Cura for 3D Printing",
          "Materials for 3D Printing"
        ]
      },
      {
        "title": "Advanced Output & Application",
        "items": [
          "Printing your Design",
          "Finishing your 3D prints",
          "Cost estimation for 3D Printed parts",
          "3D Printing resources",
          "Challenges in Manufacturing"
        ]
      }
    ]
  }
];
