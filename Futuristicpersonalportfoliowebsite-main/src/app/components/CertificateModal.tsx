import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Download, ExternalLink, Award } from "lucide-react";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  score?: string;
  grade?: string;
  date?: string;
  color: string;
  description?: string;
  topics?: string[];
  file?: string;
}

interface Props {
  cert: Certificate | null;
  onClose: () => void;
}

export function CertificateModal({ cert, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [loadStatus, setLoadStatus] = useState<"LOADING" | "SUCCESS" | "FAILED">("LOADING");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    if (cert) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, cert]);

  useEffect(() => {
    if (cert && cert.file) {
      setLoadStatus("LOADING");
      const url = `/certificates/${cert.file}`;
      
      console.log(`Loading certificate:\n${cert.title}\n\nResolved URL:\n${url}`);
      
      fetch(url, { method: 'HEAD' })
        .then(res => {
          if (res.ok) {
            console.log("Status:\nSUCCESS");
            setLoadStatus("SUCCESS");
          } else {
            console.log("Status:\nFAILED");
            setLoadStatus("FAILED");
          }
        })
        .catch(() => {
          console.log("Status:\nFAILED");
          setLoadStatus("FAILED");
        });
    }
  }, [cert]);

  if (!cert) return null;
  const pdfUrl = cert.file ? `/certificates/${cert.file}` : null;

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
            borderRadius: "24px", width: "100%", maxWidth: "900px",
            maxHeight: "90vh", overflow: "hidden",
            display: "flex", flexDirection: "column",
            boxShadow: `0 32px 64px rgba(0,0,0,0.5)`,
          }}
        >
          {/* Header */}
          <div style={{ padding: "32px", borderBottom: "1px solid var(--card-border)", position: "relative", flexShrink: 0, background: `linear-gradient(to bottom, ${cert.color}10 0%, transparent 100%)` }}>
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

            <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "16px", background: "var(--bg-primary)", border: `1px solid ${cert.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Award size={32} color={cert.color} />
              </div>
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: cert.color, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  {cert.issuer} {cert.date && `• ${cert.date}`}
                </p>
                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>
                  {cert.title}
                </h2>
                {(cert.score || cert.grade) && (
                  <div style={{ marginTop: "12px", display: "inline-block", padding: "4px 12px", borderRadius: "100px", background: `${cert.color}20`, color: cert.color, fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>
                    {cert.score ? `Score: ${cert.score}` : `Grade: ${cert.grade}`}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: "32px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "32px", flex: 1 }}>
            
            {cert.description && (
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                  Overview
                </h4>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>
                  {cert.description}
                </p>
              </div>
            )}

            {cert.topics && cert.topics.length > 0 && (
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
                  Key Topics Covered
                </h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {cert.topics.map(topic => (
                    <span key={topic} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--text-primary)", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "6px", padding: "6px 12px" }}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Document Viewer */}
            {pdfUrl && (
              <div style={{ marginTop: "16px", flex: 1, display: "flex", flexDirection: "column", minHeight: "400px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    Certificate Document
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
                      style={{ display: "flex", alignItems: "center", gap: "8px", background: cert.color, color: "#000000", padding: "8px 16px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none", transition: "transform 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                      onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                    >
                      <Download size={16} /> Download
                    </a>
                  </div>
                </div>
                
                <div style={{ flex: 1, background: "var(--bg-primary)", borderRadius: "12px", border: "1px solid var(--card-border)", overflow: "hidden" }}>
                  {loadStatus === "FAILED" ? (
                    <div style={{ padding: "40px", textAlign: "center", color: "var(--text-secondary)", fontFamily: "'Inter', sans-serif", fontSize: "1rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "600px" }}>
                      <Award size={64} color="var(--text-secondary)" style={{ marginBottom: "16px", opacity: 0.5 }} />
                      <p style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: "8px", fontSize: "1.2rem" }}>Certificate preview unavailable</p>
                      <p style={{ fontSize: "0.95rem", marginBottom: "24px", maxWidth: "400px", lineHeight: 1.5 }}>
                        The document preview could not be loaded automatically. You can still open or download the certificate using the buttons below.
                      </p>
                      <div style={{ display: "flex", gap: "12px" }}>
                        <a href={pdfUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", color: "var(--text-primary)", padding: "10px 20px", borderRadius: "8px", textDecoration: "none", fontWeight: 600, fontSize: "0.9rem", transition: "background 0.2s" }} onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")} onMouseLeave={e => (e.currentTarget.style.background = "var(--glass-surface)")}>
                          <ExternalLink size={18} /> Open Certificate
                        </a>
                        <a href={pdfUrl} download style={{ display: "flex", alignItems: "center", gap: "8px", background: cert.color, color: "#000", padding: "10px 20px", borderRadius: "8px", textDecoration: "none", fontWeight: 600, fontSize: "0.9rem", transition: "transform 0.2s" }} onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")} onMouseLeave={e => (e.currentTarget.style.transform = "none")}>
                          <Download size={18} /> Download Certificate
                        </a>
                      </div>
                    </div>
                  ) : (
                    <iframe 
                      src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`} 
                      width="100%" 
                      height="600" 
                      style={{ border: "none", display: "block", minHeight: "600px" }} 
                      title="Certificate Preview"
                    />
                  )}
                </div>
              </div>
            )}
            
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
