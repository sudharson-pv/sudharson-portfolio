import { Routes, Route } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import "../styles/fonts.css";
import { SemiconductorBackground } from "./components/SemiconductorBackground";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Certifications } from "./components/Certifications";
import { Achievements } from "./components/Achievements";
import { Internships } from "./components/Internships";
import { Workshops } from "./components/Workshops";
import { Resume } from "./components/Resume";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import ResumePage from "./pages/ResumePage";

function PortfolioHome() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))",
          transformOrigin: "0%",
          scaleX,
          zIndex: 99999,
          boxShadow: "0 0 10px var(--accent-cyan)"
        }}
      />
      {/* Global styles & CSS variables */}
      <style>{`
        :root, :root[data-theme="dark"] {
          --bg-primary: #020617;
          --bg-secondary: #0B1120;
          --bg-section: #111827;
          --accent-cyan: #00E5FF;
          --accent-blue: #3B82F6;
          --accent-purple: #8B5CF6;
          --text-primary: #FFFFFF;
          --text-secondary: #94A3B8;
          --card-border: rgba(255,255,255,0.08);
          --glass-surface: rgba(255,255,255,0.05);
          --particle-opacity: 0.4;
          --glow-opacity: 0.25;
        }

        :root[data-theme="light"] {
          --bg-primary: #FFFFFF;
          --bg-secondary: #F8FAFC;
          --bg-section: #F1F5F9;
          --accent-cyan: #00B8D9;
          --accent-blue: #2563EB;
          --accent-purple: #7C3AED;
          --text-primary: #0F172A;
          --text-secondary: #64748B;
          --card-border: #E2E8F0;
          --glass-surface: rgba(255,255,255,0.6);
          --particle-opacity: 0.2;
          --glow-opacity: 0.1;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background: var(--bg-primary);
          color: var(--text-primary);
        }

        body, section, nav, footer, .glass-card, div {
          transition: background-color 0.5s ease-in-out, border-color 0.5s ease-in-out, box-shadow 0.5s ease-in-out;
        }

        h1, h2, h3, h4, h5, h6, p, span, a, button, svg path, svg circle, svg rect {
          transition: color 0.5s ease-in-out, fill 0.5s ease-in-out, stroke 0.5s ease-in-out, opacity 0.5s ease-in-out;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: var(--bg-primary);
        }
        ::-webkit-scrollbar-thumb {
          background: var(--accent-blue);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: var(--accent-cyan);
        }

        ::selection {
          background: var(--accent-cyan);
          color: #000;
        }

        section {
          position: relative;
          z-index: 1;
        }

        /* Standard Glassmorphism Card Utility */
        .glass-card {
          background: var(--glass-surface);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--card-border);
          border-radius: 20px;
          padding: 32px;
          position: relative;
        }

        @keyframes tracePulse {
          0%, 100% { opacity: 0.2; stroke-width: 0.5; stroke: var(--text-secondary); }
          50% { opacity: 1; stroke-width: 1.5; stroke: var(--accent-cyan); filter: drop-shadow(0 0 4px var(--accent-cyan)); }
        }
      `}</style>

      <SemiconductorBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Achievements />
      <Internships />
      <Workshops />
      <Resume />
      <Contact />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioHome />} />
      <Route path="/resume" element={<ResumePage />} />
    </Routes>
  );
}
