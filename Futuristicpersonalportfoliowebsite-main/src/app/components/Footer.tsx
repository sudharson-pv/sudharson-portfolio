import { motion } from "motion/react";
import { Github, Linkedin, Mail, Twitter, ArrowUp } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/sudharson-pv", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/p-v-sudharson-62330b28a/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:sudharsonpv93@gmail.com", label: "Email" },
  { icon: Twitter, href: "https://twitter.com/sudharsonpv", label: "Twitter" },
];

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer style={{ background: "var(--bg-primary)", borderTop: "1px solid var(--card-border)", position: "relative" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "60px 2rem 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: "48px", marginBottom: "48px" }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "14px", color: "var(--text-primary)" }}>
                  SPV
                </span>
              </div>
              <div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>Sudharson P V</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "var(--text-secondary)" }}>VLSI ENGINEER</p>
              </div>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.6, maxWidth: "300px" }}>
              Passionate about RTL Design, FPGA Prototyping, and next-generation ASIC architectures.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "20px" }}>Quick Links</h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {footerLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "20px" }}>Connect</h4>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {socialLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  style={{ width: "40px", height: "40px", borderRadius: "10px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget.style.color = "var(--text-primary)"); (e.currentTarget.style.background = "rgba(255,255,255,0.05)"); }}
                  onMouseLeave={e => { (e.currentTarget.style.color = "var(--text-secondary)"); (e.currentTarget.style.background = "var(--glass-surface)"); }}
                >
                  <link.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--card-border)", paddingTop: "32px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "20px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
            © {new Date().getFullYear()} Sudharson P V. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "8px", padding: "8px 16px", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--text-secondary)", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { (e.currentTarget.style.color = "var(--text-primary)"); (e.currentTarget.style.background = "rgba(255,255,255,0.05)"); }}
            onMouseLeave={e => { (e.currentTarget.style.color = "var(--text-secondary)"); (e.currentTarget.style.background = "var(--glass-surface)"); }}
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </footer>
  );
}
