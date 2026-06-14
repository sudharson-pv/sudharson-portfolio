import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Download, ExternalLink, Building2, Calendar } from "lucide-react";

interface Internship {
  id: string;
  title: string;
  company: string;
  duration: string;
  type?: string;
  color: string;
  description?: string;
  responsibilities?: string[];
  tools?: string[];
  file?: string;
}

interface Props {
  internship: Internship | null;
  onClose: () => void;
}

export function InternshipModal({ internship, onClose }: Props) {
  const pdfUrl = internship?.file ? `/internships/${internship.file}` : null;
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    if (internship) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, internship]);

  if (!internship) return null;

  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
        style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(2, 6, 23, 0.8)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "20px", overflowY: "auto",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{
            background: "var(--bg-secondary)",
            border: `1px solid var(--card-border)`,
            borderRadius: "24px", width: "100%", maxWidth: "860px",
            maxHeight: "90vh", overflow: "hidden",
            display: "flex", flexDirection: "column",
            boxShadow: `0 32px 64px rgba(0,0,0,0.5)`,
          }}
        >
          {/* Header */}
          <div style={{ padding: "32px", borderBottom: "1px solid var(--card-border)", position: "relative", flexShrink: 0, background: `linear-gradient(to bottom, ${internship.color}10 0%, transparent 100%)` }}>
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

            <div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: internship.color, background: `${internship.color}20`, padding: "4px 12px", borderRadius: "100px", display: "inline-block", marginBottom: "12px" }}>
                {internship.type || "Internship"}
              </span>
              <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2, marginBottom: "12px" }}>
                {internship.title}
              </h2>
              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.95rem", color: "var(--text-secondary)", fontFamily: "'Inter', sans-serif" }}>
                  <Building2 size={16} color={internship.color} /> {internship.company}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.95rem", color: "var(--text-secondary)", fontFamily: "'Inter', sans-serif" }}>
                  <Calendar size={16} color={internship.color} /> {internship.duration}
                </span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: "32px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "32px", flex: 1 }}>
            
            {internship.description && (
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px" }}>
                  Role Overview
                </h4>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>
                  {internship.description}
                </p>
              </div>
            )}

            {internship.responsibilities && internship.responsibilities.length > 0 && (
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "16px" }}>
                  Key Responsibilities
                </h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                  {internship.responsibilities.map(resp => (
                    <li key={resp} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)", paddingLeft: "16px", position: "relative", lineHeight: 1.6 }}>
                      <span style={{ position: "absolute", left: 0, top: "8px", width: "6px", height: "1px", background: "var(--text-secondary)", opacity: 0.5 }} />
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {internship.tools && internship.tools.length > 0 && (
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "16px" }}>
                  Technologies & Tools
                </h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {internship.tools.map(tool => (
                    <span key={tool} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--text-primary)", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "6px", padding: "6px 12px" }}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Certificate/Document Viewer */}
            {pdfUrl && (
              <div style={{ marginTop: "16px", flex: 1, display: "flex", flexDirection: "column", minHeight: "400px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    Completion Certificate
                  </h4>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "1px solid var(--card-border)", color: "var(--text-primary)", padding: "8px 16px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none", transition: "background 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.background = "var(--glass-surface)")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    >
                      <ExternalLink size={16} /> Open
                    </a>
                    <a
                      href={pdfUrl}
                      download
                      style={{ display: "flex", alignItems: "center", gap: "8px", background: internship.color, color: "#000000", padding: "8px 16px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none", transition: "transform 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                      onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                    >
                      <Download size={16} /> Download
                    </a>
                  </div>
                </div>
                
                <div style={{ flex: 1, background: "var(--bg-primary)", borderRadius: "12px", border: "1px solid var(--card-border)", overflow: "hidden" }}>
                  <object data={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`} type="application/pdf" width="100%" height="100%" style={{ minHeight: "400px" }}>
                    <div style={{ padding: "40px", textAlign: "center", color: "var(--text-secondary)", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>
                      <p>Unable to display PDF natively. <a href={pdfUrl} target="_blank" rel="noreferrer" style={{ color: internship.color }}>Click here to view it</a>.</p>
                    </div>
                  </object>
                </div>
              </div>
            )}
            
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
