import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { objectives } from './data/courses';
import { GridTile } from './components/GridTile';
import { TriFoldModal } from './components/TriFoldModal';
import './App.css';

const App = () => {
  const [activeCourse, setActiveCourse] = useState(null);

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-content">
          <div className="logo">LASAK<span>EDU</span></div>
          <div className="nav-links">
            {/* Nav links can be added here */}
          </div>
        </div>
      </nav>

      {/* Objectives Section */}
      <section id="objectives" className="section container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <h1 className="hero-title" style={{ fontSize: '4rem', marginBottom: '1.5rem', fontWeight: '900', letterSpacing: '-1px' }}>Course <span>Objectives</span></h1>
          <p className="hero-subtitle" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Explore our advanced mechanical engineering, analysis, and design courses.
          </p>
        </motion.div>
        
        <motion.div layout className="courses-grid">
          {objectives.map((course, index) => (
            <GridTile key={index} course={course} onClick={() => setActiveCourse(course)} />
          ))}
        </motion.div>
        </section>

        {/* Footer */}

      <footer className="footer" style={{ padding: '3rem 0', marginTop: 'auto' }}>
        <div className="container">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', textAlign: 'center', fontWeight: '600' }}>
            LASAK EDU &copy; 2026 | Open for all learning needs.
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {activeCourse && (
          <TriFoldModal course={activeCourse} onClose={() => setActiveCourse(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
