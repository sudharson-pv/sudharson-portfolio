import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Download, ArrowRight, ChevronDown, Cpu, Binary } from "lucide-react";

const PROFILE_PHOTO = "/profile/profile-photo.jpg";
const RESUME_PDF = "/resume/resume.pdf";

export function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <section id="home" style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: "80px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", position: "relative", zIndex: 2 }} className="hero-grid">
        
        {/* Left: Content */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "100px", padding: "6px 16px", marginBottom: "24px" }}
          >
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-cyan)", boxShadow: "0 0 8px var(--accent-cyan)", animation: "pulse 2s infinite" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--accent-cyan)", letterSpacing: "0.1em" }}>Semiconductor Engineering Student</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="hero-heading"
          >
            Sudharson P V
          </motion.h1>

          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.8 }}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.75rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "24px", lineHeight: 1.3 }}
            className="hero-subtitle"
          >
            Aspiring ASIC Engineer<br />
            <span style={{ color: "var(--text-secondary)" }}>RTL Designer & FPGA Developer</span>
          </motion.h2>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.0 }}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.125rem", color: "var(--text-secondary)", maxWidth: "500px", marginBottom: "40px", lineHeight: 1.6 }}
          >
            Focused on RTL Design, FPGA Prototyping, Logic Synthesis, Static Timing Analysis, Physical Design, and Semiconductor Systems.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.2 }}
            style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "48px" }}
            className="hero-buttons"
          >
            <button
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--accent-cyan)", color: "#000000", border: "none", padding: "14px 28px", borderRadius: "12px", fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: 600, cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 24px rgba(0, 229, 255, 0.3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "none"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "none"; }}
            >
              View Projects <ArrowRight size={18} />
            </button>
            <a
              href={RESUME_PDF} download="Sudharson_PV_Resume.pdf"
              style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", color: "var(--text-primary)", padding: "14px 28px", borderRadius: "12px", fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: 600, textDecoration: "none", transition: "all 0.3s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--accent-cyan)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--glass-surface)"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--card-border)"; }}
            >
              <Download size={18} /> Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right: Profile Photo */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative", perspective: 1000 }}
        >
          <motion.div style={{ position: "relative", width: "400px", height: "400px", rotateX, rotateY, transformStyle: "preserve-3d" }} className="profile-container"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => setHovered(true)}
          >
            {/* Soft background glow */}
            <div style={{ position: "absolute", inset: "-40px", background: "radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)", opacity: 0.15, filter: "blur(40px)", zIndex: 0 }} />

            {/* Subtle orbit ring */}
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              style={{ position: "absolute", inset: "-20px", width: "calc(100% + 40px)", height: "calc(100% + 40px)", zIndex: 1 }}
            >
              <circle cx="50%" cy="50%" r="48%" fill="none" stroke="var(--card-border)" strokeWidth="1" />
              <circle cx="50%" cy="2%" r="4" fill="var(--accent-cyan)" />
              <circle cx="98%" cy="50%" r="3" fill="var(--accent-purple)" opacity="0.6" />
            </motion.svg>

            {/* Profile Image Container */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden",
              border: "1px solid var(--card-border)",
              boxShadow: hovered ? "0 0 40px var(--accent-cyan)" : "0 0 20px rgba(0,0,0,0.1)",
              transition: "box-shadow 0.4s ease, border-color 0.4s ease",
              zIndex: 2, background: "var(--glass-surface)"
            }}>
              
              {/* Fallback Initials (sits behind) */}
              <div style={{
                position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                opacity: loaded ? 0 : 1, transition: "opacity 0.5s ease", zIndex: 1
              }}>
                <span style={{ fontFamily: "'Poppins', sans-serif", fontSize: "76px", fontWeight: 800, color: "var(--text-secondary)" }}>SP</span>
              </div>

              {/* Actual Photo */}
              {!error && (
                <img
                  src={`${PROFILE_PHOTO}?v=${Date.now()}`}
                  alt="Sudharson P V"
                  loading="eager"
                  decoding="async"
                  onLoad={() => setLoaded(true)}
                  onError={() => setError(true)}
                  style={{
                    position: "absolute", inset: 0, width: "100%", height: "100%",
                    objectFit: "cover", objectPosition: "center top",
                    opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease, transform 0.4s ease",
                    transform: hovered ? "scale(1.05)" : "scale(1)",
                    zIndex: 2, borderRadius: "50%"
                  }}
                />
              )}
            </div>

            {/* Floating Particles (CSS only) */}
            <div style={{ position: "absolute", inset: "-30px", zIndex: 3, pointerEvents: "none" }}>
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -15, 0], opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
                  style={{
                    position: "absolute", width: "4px", height: "4px", borderRadius: "50%",
                    background: "var(--accent-cyan)", boxShadow: "0 0 8px var(--accent-cyan)",
                    top: `${20 + i * 20}%`, left: `${10 + (i % 2) * 80}%`
                  }}
                />
              ))}
            </div>

            {/* Floating Tech Icons */}
            <motion.div animate={{ y: [-15, 15, -15], rotate: [0, 10, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ position: "absolute", top: "15%", left: "-5%", background: "var(--glass-surface)", padding: "16px", borderRadius: "16px", border: "1px solid var(--card-border)", zIndex: 4, backdropFilter: "blur(12px)", boxShadow: "0 8px 32px rgba(0,229,255,0.1)", transform: "translateZ(50px)" }}>
              <Cpu size={32} color="var(--accent-cyan)" />
            </motion.div>
            <motion.div animate={{ y: [15, -15, 15], rotate: [0, -10, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }} style={{ position: "absolute", bottom: "15%", right: "-5%", background: "var(--glass-surface)", padding: "16px", borderRadius: "16px", border: "1px solid var(--card-border)", zIndex: 4, backdropFilter: "blur(12px)", boxShadow: "0 8px 32px rgba(139,92,246,0.1)", transform: "translateZ(80px)" }}>
              <Binary size={32} color="var(--accent-purple)" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", cursor: "pointer", zIndex: 3 }}
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "var(--text-secondary)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: "24px", height: "40px", borderRadius: "12px", border: "2px solid var(--text-secondary)", display: "flex", justifyContent: "center", padding: "4px" }}>
          <motion.div
            animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "4px", height: "6px", borderRadius: "2px", background: "var(--accent-cyan)" }}
          />
        </div>
      </motion.div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        
        .hero-heading {
          font-family: 'Shrikhand', cursive;
          font-weight: 400;
          font-size: clamp(50px, 5vw, 80px);
          line-height: 100%;
          letter-spacing: normal;
          color: var(--text-primary);
          margin-bottom: 16px;
          display: inline-block;
          white-space: nowrap;
          transition: transform 0.4s ease, text-shadow 0.4s ease;
        }

        .hero-heading:hover {
          transform: scale(1.02);
          text-shadow: 0 0 20px var(--accent-cyan), 0 0 40px var(--accent-purple);
        }

        :root[data-theme="light"] .hero-heading:hover {
          text-shadow: 0 0 20px var(--accent-cyan), 0 0 40px var(--accent-blue);
        }

        @media (max-width: 1024px) {
          .hero-heading { font-size: 60px !important; }
          .hero-subtitle { font-size: 1.5rem !important; }
          .profile-container { width: 350px !important; height: 350px !important; }
        }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center; gap: 3rem !important; }
          .hero-grid > div:first-child { display: flex; flexDirection: column; alignItems: center; order: 2; }
          .hero-grid > div:last-child { order: 1; }
          .hero-buttons { justifyContent: center; }
          .hero-heading { font-size: 40px !important; }
        }
        @media (max-width: 600px) {
          .hero-subtitle { font-size: 1.25rem !important; }
          .profile-container { width: 280px !important; height: 280px !important; }
        }
      `}</style>
    </section>
  );
}
