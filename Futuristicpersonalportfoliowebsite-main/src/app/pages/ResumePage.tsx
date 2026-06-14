import { motion } from "motion/react";
import { Download, Eye, ArrowLeft, FileText, Maximize2 } from "lucide-react";
import { useEffect, useState } from "react";

const RESUME_PDF = "/resume/resume.pdf";

export default function ResumePage() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Resume — Sudharson P V | VLSI Engineer";
  }, []);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = RESUME_PDF;
    a.download = "Sudharson_PV_Resume.pdf";
    a.click();
  };

  return (
    <div style={{ background: "#050816", minHeight: "100vh", color: "#FFFFFF", fontFamily: "'Inter', sans-serif" }}>
      {/* Back Nav */}
      <div style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(5,8,22,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,255,255,0.1)", padding: "16px 2rem", display: "flex", alignItems: "center", gap: "16px" }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#94A3B8", textDecoration: "none", fontSize: "14px", fontFamily: "'Inter', sans-serif", transition: "color 0.2s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#00FFFF"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#94A3B8"; }}
        >
          <ArrowLeft size={16} /> Back to Portfolio
        </a>
        <div style={{ flex: 1 }} />
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#00FFFF", letterSpacing: "0.12em" }}>
          Sudharson P V — Resume
        </span>
      </div>

      {/* Hero Section */}
      <div style={{ position: "relative", padding: "80px 2rem 60px", textAlign: "center", overflow: "hidden" }}>
        {/* Background grid */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "800px", height: "400px", background: "radial-gradient(ellipse, rgba(0,255,255,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(0,255,255,0.08)", border: "1px solid rgba(0,255,255,0.2)", borderRadius: "100px", padding: "6px 16px", marginBottom: "28px" }}>
            <FileText size={14} color="#00FFFF" />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#00FFFF", letterSpacing: "0.1em" }}>PROFESSIONAL RESUME</span>
          </div>

          <h1 style={{ fontFamily: "'Poppins', sans-serif", fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: "16px" }}>
            Resume
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "18px", color: "#94A3B8", marginBottom: "40px", maxWidth: "500px", margin: "0 auto 40px" }}>
            View or Download My Professional Resume
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(0,255,255,0.4)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.open(RESUME_PDF, "_blank")}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                background: "linear-gradient(135deg, #00FFFF, #0891B2)",
                border: "none", borderRadius: "12px", padding: "15px 32px",
                fontFamily: "'Inter', sans-serif", fontSize: "16px", fontWeight: 700,
                color: "#050816", cursor: "pointer", boxShadow: "0 0 24px rgba(0,255,255,0.3)",
              }}
            >
              <Eye size={18} /> View Resume
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04, borderColor: "#00FFFF", boxShadow: "0 0 20px rgba(0,255,255,0.15)" }}
              whileTap={{ scale: 0.97 }}
              onClick={handleDownload}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                background: "transparent", border: "1px solid rgba(0,255,255,0.3)",
                borderRadius: "12px", padding: "15px 32px",
                fontFamily: "'Inter', sans-serif", fontSize: "16px", fontWeight: 600,
                color: "#FFFFFF", cursor: "pointer", transition: "all 0.3s",
              }}
            >
              <Download size={18} /> Download Resume
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* PDF Viewer */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem 80px" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            background: "rgba(17,24,39,0.8)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(0,255,255,0.15)",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 0 80px rgba(0,255,255,0.08), 0 40px 80px rgba(0,0,0,0.5)",
          }}
        >
          {/* Browser chrome */}
          <div style={{ background: "linear-gradient(135deg, rgba(0,255,255,0.1), rgba(139,92,246,0.1))", borderBottom: "1px solid rgba(0,255,255,0.1)", padding: "16px 24px", display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ display: "flex", gap: "7px" }}>
              {["#FF5F57", "#FFBD2E", "#28CA41"].map(c => <div key={c} style={{ width: "13px", height: "13px", borderRadius: "50%", background: c }} />)}
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#94A3B8", flex: 1, textAlign: "center" }}>
              Sudharson_PV_Resume.pdf
            </span>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={handleDownload}
                style={{ display: "flex", alignItems: "center", gap: "6px", background: "rgba(0,255,255,0.1)", border: "1px solid rgba(0,255,255,0.2)", borderRadius: "6px", padding: "6px 12px", fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#00FFFF", cursor: "pointer" }}
              >
                <Download size={12} /> Download
              </button>
              <button
                onClick={() => window.open(RESUME_PDF, "_blank")}
                style={{ display: "flex", alignItems: "center", gap: "6px", background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "6px", padding: "6px 12px", fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#8B5CF6", cursor: "pointer" }}
              >
                <Maximize2 size={12} /> Fullscreen
              </button>
            </div>
          </div>

          {/* PDF iframe */}
          <div className="pdf-container" style={{ position: "relative" }}>
            <iframe
              src={`${RESUME_PDF}#toolbar=0&navpanes=0`}
              title="Sudharson P V Resume"
              style={{ width: "100%", height: "1000px", border: "none", display: "block", background: "#1a1a2e" }}
            />
          </div>
        </motion.div>

        {/* Info box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: "12px", padding: "20px 24px", marginTop: "24px", display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}
        >
          <FileText size={20} color="#8B5CF6" />
          <div style={{ flex: 1 }}>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 600, color: "#FFFFFF", marginBottom: "4px" }}>Auto-Update Support</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94A3B8", lineHeight: 1.6 }}>
              Replace <code style={{ color: "#8B5CF6", background: "rgba(139,92,246,0.12)", padding: "1px 6px", borderRadius: "4px" }}>/public/resume/resume.pdf</code> with your latest resume. The website automatically serves the new version without any code changes.
            </p>
          </div>
          <button onClick={handleDownload} style={{ display: "flex", alignItems: "center", gap: "8px", background: "linear-gradient(135deg, #00FFFF, #0891B2)", border: "none", borderRadius: "10px", padding: "12px 24px", fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 600, color: "#050816", cursor: "pointer", boxShadow: "0 0 20px rgba(0,255,255,0.2)", flexShrink: 0 }}>
            <Download size={15} /> Download Resume
          </button>
        </motion.div>
      </div>

      {/* Floating download button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,255,255,0.4)" }}
        whileTap={{ scale: 0.95 }}
        onClick={handleDownload}
        style={{
          position: "fixed", bottom: "32px", right: "32px", zIndex: 999,
          display: "flex", alignItems: "center", gap: "10px",
          background: "linear-gradient(135deg, #00FFFF, #0891B2)",
          border: "none", borderRadius: "999px", padding: "14px 24px",
          fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 700,
          color: "#050816", cursor: "pointer",
          boxShadow: "0 0 30px rgba(0,255,255,0.3), 0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        <Download size={16} /> Download Resume
      </motion.button>

      <style>{`
        @media (max-width: 768px) {
          .pdf-container iframe { height: 600px !important; }
        }
      `}</style>
    </div>
  );
}
