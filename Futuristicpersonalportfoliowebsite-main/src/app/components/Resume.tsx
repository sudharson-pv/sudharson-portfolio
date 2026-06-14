import { motion } from "motion/react";
import { Download, Eye, GraduationCap, Code2, Briefcase, FileText } from "lucide-react";

const resumeHighlights = [
  { icon: GraduationCap, label: "B.E. Electronics Engineering", sub: "Specialization: VLSI Design & Technology (CGPA: 7.79 / 10)" },
  { icon: Code2, label: "Core Technical Skills", sub: "Verilog HDL, SystemVerilog, RTL, FPGA, ASIC Flow, STA" },
  { icon: Briefcase, label: "Internships & Projects", sub: "RTL Synthesis Intern, Embedded Intern, FPGA CNN Accelerator" },
  { icon: FileText, label: "Professional Development", sub: "Bharat AI-SoC, RISC-V Symposium, NPTEL Certifications" },
];

const RESUME_PDF = "/resume/resume.pdf";

export function Resume() {
  return (
    <section id="resume" style={{ padding: "100px 0", position: "relative" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "60px" }}
        >
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "2.5rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: "16px",
            display: "inline-block",
            position: "relative"
          }}>
            Resume
            <div style={{ position: "absolute", bottom: "-8px", left: "0", width: "60%", height: "3px", background: "var(--accent-blue)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "start" }} className="resume-grid">
          {/* Left: Highlights */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "24px" }}>
              Profile Snapshot
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {resumeHighlights.map((hl, i) => (
                <div key={i} className="glass-card" style={{ padding: "20px", display: "flex", alignItems: "flex-start", gap: "16px" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <hl.icon size={24} color="var(--accent-cyan)" />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>
                      {hl.label}
                    </h4>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                      {hl.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ display: "flex", gap: "16px", marginTop: "32px", flexWrap: "wrap" }}>
              <a
                href={RESUME_PDF} download="Sudharson_PV_Resume.pdf"
                style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--accent-cyan)", color: "#000000", border: "none", padding: "14px 28px", borderRadius: "12px", fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, cursor: "pointer", textDecoration: "none", transition: "transform 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "none")}
              >
                <Download size={20} /> Download PDF
              </a>
              <a
                href={RESUME_PDF} target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "1px solid var(--accent-cyan)", color: "var(--accent-cyan)", padding: "14px 28px", borderRadius: "12px", fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, cursor: "pointer", textDecoration: "none", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,229,255,0.1)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                <Eye size={20} /> View Online
              </a>
            </div>
          </motion.div>

          {/* Right: Embedded PDF Viewer */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="glass-card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ background: "var(--bg-secondary)", borderBottom: "1px solid var(--card-border)", padding: "12px 20px", display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ display: "flex", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FF5F57" }} />
                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FFBD2E" }} />
                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#28CA41" }} />
              </div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                sudharson_pv_resume.pdf
              </span>
            </div>
            <div style={{ height: "600px", background: "var(--bg-primary)" }}>
              <object data={`${RESUME_PDF}#toolbar=1&navpanes=0&scrollbar=1`} type="application/pdf" width="100%" height="100%">
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: "20px", textAlign: "center" }}>
                  <FileText size={48} color="var(--text-secondary)" style={{ marginBottom: "16px" }} />
                  <p style={{ fontFamily: "'Inter', sans-serif", color: "var(--text-secondary)", marginBottom: "16px" }}>
                    PDF viewer is not available in this browser.
                  </p>
                  <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-cyan)", fontFamily: "'Inter', sans-serif", fontWeight: 600, textDecoration: "none" }}>
                    Open PDF Document
                  </a>
                </div>
              </object>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .resume-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
