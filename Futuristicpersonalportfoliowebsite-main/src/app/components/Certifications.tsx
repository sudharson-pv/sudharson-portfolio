import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Award, Eye } from "lucide-react";
import { CertificateModal } from "./CertificateModal";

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

function CertCard({ cert, index, onView }: { cert: Certificate; index: number; onView: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, boxShadow: `0 12px 40px ${cert.color}40`, borderColor: cert.color }}
      className="glass-card"
      style={{ padding: "24px", cursor: "pointer", display: "flex", flexDirection: "column", gap: "16px", height: "100%", transition: "border-color 0.3s ease, box-shadow 0.3s ease", overflow: "hidden" }}
      onClick={onView}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ position: "absolute", inset: 0, background: `linear-gradient(45deg, transparent, ${cert.color}30, transparent)`, zIndex: 0, pointerEvents: "none" }}
      />
      <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Award size={24} color={cert.color} />
        </div>
        {(cert.score || cert.grade) && (
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: cert.color, background: `${cert.color}20`, padding: "4px 10px", borderRadius: "100px" }}>
            {cert.score || cert.grade}
          </span>
        )}
      </div>

      <div style={{ position: "relative", zIndex: 1, flex: 1 }}>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: cert.color, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px" }}>
          {cert.issuer}
        </p>
        <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "8px" }}>
          {cert.title}
        </h3>
        {cert.date && (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "12px" }}>
            {cert.date}
          </p>
        )}
      </div>

      <button style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "none", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", transition: "color 0.2s", marginTop: "auto" }} onMouseEnter={e => (e.currentTarget.style.color = cert.color)} onMouseLeave={e => (e.currentTarget.style.color = "var(--text-primary)")}>
        <Eye size={16} /> View Certificate
      </button>
    </motion.div>
  );
}

export function Certifications() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  useEffect(() => {
    fetch("/data/certificates.json")
      .then(res => res.json())
      .then(data => setCerts(data))
      .catch(err => console.error("Error loading certificates:", err));
  }, []);

  return (
    <section id="certifications" style={{ padding: "100px 0", position: "relative" }}>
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
            Certifications
            <div style={{ position: "absolute", bottom: "-8px", left: "0", width: "60%", height: "3px", background: "var(--accent-purple)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}>
          {certs.map((cert, index) => (
            <CertCard key={cert.id} cert={cert} index={index} onView={() => setSelectedCert(cert)} />
          ))}
        </div>
      </div>

      {selectedCert && <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />}
    </section>
  );
}
