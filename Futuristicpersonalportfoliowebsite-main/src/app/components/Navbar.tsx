import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, FileText, Sun, Moon } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Internships", href: "#internships" },
  { label: "Workshops", href: "#workshops" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map(l => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isResumePage = typeof window !== "undefined" && window.location.pathname === "/resume";

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          background: scrolled ? "rgba(2, 6, 23, 0.8)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
          transition: "background 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease",
          padding: "0 2rem",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", alignItems: "center", height: "72px" }}>
          {/* Logo */}
          <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px", marginRight: "auto" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "9px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>SP</span>
            </div>
            <div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: 700, color: "var(--text-primary)" }}>Sudharson P V</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "var(--text-secondary)", letterSpacing: "0.05em" }}>VLSI ENGINEER</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }} className="desktop-nav">
            {navLinks.map(link => {
              const isActive = active === link.href.replace("#", "");
              return (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: isActive ? 500 : 400,
                    color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                    padding: "8px 12px",
                    position: "relative",
                    transition: "color 0.2s ease",
                    opacity: isActive ? 1 : 0.8,
                  }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.opacity = "0.8"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}
                >
                  {link.label}
                  {isActive && (
                    <motion.div layoutId="nav-indicator" style={{ position: "absolute", bottom: "4px", left: "12px", right: "12px", height: "2px", background: "var(--accent-cyan)", borderRadius: "2px" }} />
                  )}
                </button>
              );
            })}

            {/* Resume dedicated page link */}
            <a
              href="/resume"
              style={{
                display: "flex", alignItems: "center", gap: "6px", marginLeft: "12px",
                background: "transparent",
                border: "1px solid var(--accent-cyan)",
                borderRadius: "8px", padding: "8px 16px",
                fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 500,
                color: "var(--accent-cyan)", textDecoration: "none",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0, 229, 255, 0.1)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
            >
              <FileText size={14} /> Resume
            </a>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              style={{
                background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "8px",
                width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", color: "var(--text-primary)", marginLeft: "8px", transition: "all 0.2s"
              }}
              onMouseEnter={e => { (e.currentTarget.style.background = "rgba(255,255,255,0.1)"); }}
              onMouseLeave={e => { (e.currentTarget.style.background = "var(--glass-surface)"); }}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "8px", width: "40px", height: "40px", display: "none", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-primary)" }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed", top: "72px", left: 0, right: 0, zIndex: 999,
              background: "rgba(2, 6, 23, 0.95)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
              borderBottom: "1px solid var(--card-border)", padding: "1rem 2rem 2rem 2rem",
              display: "flex", flexDirection: "column", gap: "4px",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: "none", border: "none", cursor: "pointer", textAlign: "left",
                  fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: 500,
                  color: active === link.href.replace("#", "") ? "var(--text-primary)" : "var(--text-secondary)",
                  padding: "12px 16px", borderRadius: "8px",
                  backgroundClip: "padding-box",
                  backgroundColor: active === link.href.replace("#", "") ? "var(--glass-surface)" : "transparent",
                  transition: "all 0.2s",
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <a href="/resume" style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "center", background: "transparent", border: "1px solid var(--accent-cyan)", borderRadius: "8px", padding: "12px 16px", fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: 500, color: "var(--accent-cyan)", textDecoration: "none", marginTop: "12px" }}>
              <FileText size={16} /> View Resume Page
            </a>
            <button
              onClick={toggleTheme}
              style={{
                background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "8px",
                padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                cursor: "pointer", color: "var(--text-primary)", marginTop: "8px", transition: "all 0.2s",
                fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: 500
              }}
            >
              {theme === "light" ? <Sun size={16} /> : <Moon size={16} />} 
              {theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1150px) { .desktop-nav { display: none !important; } .mobile-menu-btn { display: flex !important; } }
      `}</style>
    </>
  );
}
