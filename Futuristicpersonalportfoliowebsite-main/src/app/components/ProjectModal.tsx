import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Download, FileText, ChevronLeft, ChevronRight, Image as ImageIcon, Github } from "lucide-react";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  sections?: { title: string; content: string }[];
  tags: string[];
  features: string[];
  color: string;
  thumbnail?: string;
  report?: string;
  github?: string;
  screenshots?: string[];
  fallbackImage?: string;
}

interface Props {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [screenshotIdx, setScreenshotIdx] = useState(0);
  const [thumbError, setThumbError] = useState(false);
  const [ssErrors, setSsErrors] = useState<Record<number, boolean>>({});
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setScreenshotIdx(0);
    setThumbError(false);
    setSsErrors({});
  }, [project?.id]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && project?.screenshots?.length) setScreenshotIdx(i => (i + 1) % (project.screenshots?.length || 1));
      if (e.key === "ArrowLeft" && project?.screenshots?.length) setScreenshotIdx(i => (i - 1 + (project.screenshots?.length || 1)) % (project.screenshots?.length || 1));
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; };
  }, [onClose, project]);

  if (!project) return null;
  const bannerSrc = !thumbError && project.thumbnail ? project.thumbnail : project.fallbackImage;
  const shots = project.screenshots || [];
  const validShots = shots.filter((_, i) => !ssErrors[i]);

  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
        style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0, 0, 0, 0.75)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "20px", overflowY: "auto",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{
            background: "var(--bg-secondary)",
            border: `1px solid rgba(255,255,255,0.08)`,
            borderRadius: "24px", 
            width: "100%", 
            maxWidth: "1200px",
            maxHeight: "90vh", overflow: "hidden",
            display: "flex", flexDirection: "column",
            boxShadow: `0 0 40px ${project.color}30, 0 32px 64px rgba(0,0,0,0.5)`,
          }}
        >
          {/* Top Bar */}
          <div style={{ position: "relative", padding: "32px", borderBottom: "1px solid var(--card-border)", background: `linear-gradient(to right, ${project.color}15, transparent)`, flexShrink: 0 }}>
            <button onClick={onClose} style={{
              position: "absolute", top: "24px", right: "24px",
              background: "var(--glass-surface)", border: "1px solid var(--card-border)",
              backdropFilter: "blur(10px)", borderRadius: "8px", width: "36px", height: "36px",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "var(--text-secondary)",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => { (e.currentTarget.style.color = "var(--text-primary)"); (e.currentTarget.style.background = "rgba(255,255,255,0.1)"); }}
            onMouseLeave={e => { (e.currentTarget.style.color = "var(--text-secondary)"); (e.currentTarget.style.background = "var(--glass-surface)"); }}>
              <X size={20} />
            </button>

            <div style={{ paddingRight: "48px" }}>
              <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: "2rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2, marginBottom: "16px" }}>
                {project.title}
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {project.tags.map(tag => (
                  <span key={tag} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: "var(--text-primary)", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "6px", padding: "6px 12px" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: "32px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "32px", flex: 1 }}>
            
            {/* Sections */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              {project.sections && project.sections.map((section, idx) => (
                <div key={idx}>
                  <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "4px", height: "16px", borderRadius: "2px", background: project.color }} />
                    {section.title}
                  </h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.8, whiteSpace: "pre-line" }}>
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div style={{ borderTop: "1px solid var(--card-border)", paddingTop: "24px", display: "flex", flexWrap: "wrap", gap: "16px" }}>
              {project.report && (
                <>
                  <a
                    href={project.report}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: "8px", background: project.color, color: "#000000", padding: "12px 24px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, textDecoration: "none", transition: "transform 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                  >
                    <FileText size={18} /> View Report
                  </a>
                  <a
                    href={project.report}
                    download
                    style={{ display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "1px solid var(--card-border)", color: "var(--text-primary)", padding: "12px 24px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, textDecoration: "none", transition: "background 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "var(--glass-surface)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <Download size={18} /> Download Report
                  </a>
                </>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", color: "var(--text-primary)", padding: "12px 24px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, textDecoration: "none", transition: "background 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "var(--glass-surface)")}
                >
                  <Github size={18} /> GitHub Repository
                </a>
              )}
            </div>

            {/* Screenshots Gallery */}
            {validShots.length > 0 && (
              <div style={{ borderTop: "1px solid var(--card-border)", paddingTop: "32px" }}>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <ImageIcon size={20} color={project.color} />
                  Project Gallery
                </h4>
                
                <div style={{ background: "var(--bg-primary)", borderRadius: "16px", overflow: "hidden", position: "relative", border: "1px solid var(--card-border)", aspectRatio: "16/9" }}>
                  <AnimatePresence mode="wait">
                      <motion.img
                        key={screenshotIdx}
                        src={validShots[screenshotIdx]}
                        alt={`Screenshot ${screenshotIdx + 1}`}
                        onError={() => setSsErrors(p => ({ ...p, [screenshotIdx]: true }))}
                        onClick={() => setIsZoomed(true)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ width: "100%", height: "100%", objectFit: "contain", background: "#000000", cursor: "zoom-in" }}
                      />
                  </AnimatePresence>

                  {validShots.length > 1 && (
                    <>
                      <button
                        onClick={() => setScreenshotIdx((screenshotIdx - 1 + validShots.length) % validShots.length)}
                        style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", background: "rgba(2, 6, 23, 0.6)", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", cursor: "pointer", transition: "background 0.2s" }}
                        onMouseEnter={e => (e.currentTarget.style.background = "rgba(2, 6, 23, 0.9)")}
                        onMouseLeave={e => (e.currentTarget.style.background = "rgba(2, 6, 23, 0.6)")}
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button
                        onClick={() => setScreenshotIdx((screenshotIdx + 1) % validShots.length)}
                        style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", background: "rgba(2, 6, 23, 0.6)", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "50%", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", cursor: "pointer", transition: "background 0.2s" }}
                        onMouseEnter={e => (e.currentTarget.style.background = "rgba(2, 6, 23, 0.9)")}
                        onMouseLeave={e => (e.currentTarget.style.background = "rgba(2, 6, 23, 0.6)")}
                      >
                        <ChevronRight size={24} />
                      </button>
                      
                      {/* Dots */}
                      <div style={{ position: "absolute", bottom: "16px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "8px", background: "rgba(2, 6, 23, 0.6)", backdropFilter: "blur(4px)", padding: "8px 12px", borderRadius: "20px" }}>
                        {validShots.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setScreenshotIdx(i)}
                            style={{ width: "8px", height: "8px", borderRadius: "50%", padding: 0, border: "none", background: i === screenshotIdx ? project.color : "rgba(255,255,255,0.3)", cursor: "pointer", transition: "background 0.2s" }}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
            
          </div>
        </motion.div>
      </motion.div>

      {/* Zoom Overlay */}
      {isZoomed && validShots[screenshotIdx] && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setIsZoomed(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 100000,
            background: "rgba(0, 0, 0, 0.9)", backdropFilter: "blur(10px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "zoom-out", padding: "20px"
          }}
        >
          <img
            src={validShots[screenshotIdx]}
            alt={`Screenshot ${screenshotIdx + 1} Zoomed`}
            style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
