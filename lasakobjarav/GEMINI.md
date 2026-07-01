# LASAK EDU - Mechanical Engineering Course Intro

## Project Overview

This project is a modern, interactive single-page application (SPA) designed to showcase mechanical engineering, analysis, and design courses for "LASAK EDU". The application features a rich, highly interactive user interface that utilizes 3D CSS animations to present course modules as unfolding "blueprints".

**Key Technologies:**
*   **Framework:** React (v19)
*   **Build Tool:** Vite
*   **Animations:** Framer Motion (extensively used for complex 3D transforms, spring physics, and layout transitions)
*   **Icons:** Lucide React
*   **Styling:** Custom CSS (`App.css`, `index.css`) mixed with inline styles for dynamic animation properties.
*   **3D Graphics:** Three.js and React Three Fiber are included in dependencies (likely utilized in `src/canvas/Scene.jsx` for additional 3D rendering).

**Architecture:**
The application follows a standard React component-based architecture.
*   **Main Entry:** `src/App.jsx` handles the main layout, navigation, and orchestrates the transition between the grid view and detailed modal view.
*   **UI Components:** Reusable components like `GridTile.jsx` (interactive course cards) and `TriFoldModal.jsx` (the 3D folding blueprint view).
*   **Data Layer:** Course content and objectives are decoupled from the UI and stored in `src/data/courses.jsx`.

## Building and Running

Ensure you have Node.js installed, then use standard npm scripts to manage the project:

*   **Install Dependencies:** `npm install`
*   **Start Development Server:** `npm run dev`
*   **Build for Production:** `npm run build`
*   **Preview Production Build:** `npm run preview`
*   **Run Linter:** `npm run lint`

## Development Conventions

*   **Animations & Transitions:** The project relies heavily on `framer-motion`. When adding new UI elements, prefer using Framer Motion (`<motion.div>`) for enter/exit animations, hover effects, and particularly `layoutId` for seamless transitions between different component states (e.g., expanding a card into a modal).
*   **Styling Strategy:** The project uses a "glassmorphism" aesthetic (`glass-card` class). While external CSS files define structural and thematic styles, inline styling is frequently used in conjunction with Framer Motion to manipulate 3D space (`transformStyle: 'preserve-3d'`, `translateZ`, `rotateY`).
*   **Component Structure:** Prefer functional components with React Hooks. Ensure UI components remain focused on presentation, passing complex data structures down via props.
*   **Theming:** The UI employs an engineering/blueprint theme, utilizing specific colors (e.g., `#1eb3e5`, `rgba(2, 80, 139)`) and visual cues like blueprint creases and technical fonts for the expanded views.
