import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, Building2, Eye } from "lucide-react";
import { InternshipModal } from "./InternshipModal";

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

function InternCard({ intern, index, onView }: { intern: Internship; index: number; onView: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, boxShadow: `0 12px 40px ${intern.color}40`, borderColor: intern.color }}
      className="glass-card"
      onClick={onView}
      style={{ padding: "32px", cursor: "pointer", display: "flex", flexDirection: "column", gap: "20px", transition: "border-color 0.3s ease, box-shadow 0.3s ease", overflow: "hidden" }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ position: "absolute", inset: 0, background: `linear-gradient(45deg, transparent, ${intern.color}30, transparent)`, zIndex: 0, pointerEvents: "none" }}
      />
      <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Briefcase size={24} color={intern.color} />
          </div>
          <div>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>{intern.title}</h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: intern.color, display: "flex", alignItems: "center", gap: "8px" }}>
              <Building2 size={16} /> {intern.company}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: intern.color, background: `${intern.color}20`, padding: "4px 12px", borderRadius: "100px" }}>
            {intern.type || "Internship"}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
            <Calendar size={14} /> {intern.duration}
          </span>
        </div>
      </div>

      {intern.description && (
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {intern.description}
        </p>
      )}

      {intern.tools && intern.tools.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {intern.tools.map(t => (
            <span key={t} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: "var(--text-primary)", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "6px", padding: "6px 12px" }}>{t}</span>
          ))}
        </div>
      )}

      <button style={{ display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "none", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, cursor: "pointer", transition: "color 0.2s", marginTop: "auto", paddingTop: "12px", borderTop: "1px solid var(--card-border)" }} onMouseEnter={e => (e.currentTarget.style.color = intern.color)} onMouseLeave={e => (e.currentTarget.style.color = "var(--text-primary)")}>
        <Eye size={16} /> View Details
      </button>
    </motion.div>
  );
}

export function Internships() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [selected, setSelected] = useState<Internship | null>(null);

  useEffect(() => {
    fetch("/data/internships.json")
      .then(res => res.json())
      .then(data => setInternships(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section id="internships" style={{ padding: "100px 0", position: "relative" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 2rem" }}>
        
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
            Experience
            <div style={{ position: "absolute", bottom: "-8px", left: "0", width: "60%", height: "3px", background: "var(--accent-cyan)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {internships.map((item, idx) => (
            <InternCard key={item.id} intern={item} index={idx} onView={() => setSelected(item)} />
          ))}
        </div>
      </div>

      {selected && <InternshipModal internship={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
