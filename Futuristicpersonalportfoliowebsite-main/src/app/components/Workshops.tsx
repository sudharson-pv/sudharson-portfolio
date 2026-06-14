import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, X, Download, Calendar, ExternalLink } from "lucide-react";

interface Workshop {
  id: string;
  title: string;
  organizer: string;
  date: string;
  duration?: string;
  type: string;
  color: string;
  description: string;
  topics?: string[];
  certificate?: string;
  hasCertificate?: boolean;
}

function WorkshopModal({ workshop, onClose }: { workshop: Workshop; onClose: () => void }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; };
  }, [onClose]);

  const certUrl = workshop.certificate ? `/certificates/${workshop.certificate}` : null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(2, 6, 23, 0.8)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", overflowY: "auto" }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={e => e.stopPropagation()}
          style={{ background: "var(--bg-secondary)", border: "1px solid var(--card-border)", borderRadius: "24px", width: "100%", maxWidth: "800px", maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 32px 64px rgba(0,0,0,0.5)" }}
        >
          {/* Header */}
          <div style={{ padding: "32px", borderBottom: "1px solid var(--card-border)", background: `linear-gradient(to bottom, ${workshop.color}10 0%, transparent 100%)`, position: "relative", flexShrink: 0 }}>
            <button onClick={onClose} style={{ position: "absolute", top: "24px", right: "24px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "8px", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-secondary)", transition: "all 0.2s" }}
            onMouseEnter={e => { (e.currentTarget.style.color = "var(--text-primary)"); (e.currentTarget.style.background = "rgba(255,255,255,0.1)"); }}
            onMouseLeave={e => { (e.currentTarget.style.color = "var(--text-secondary)"); (e.currentTarget.style.background = "var(--glass-surface)"); }}>
              <X size={20} />
            </button>

            <div style={{ display: "flex", alignItems: "flex-start", gap: "24px", paddingRight: "48px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "16px", background: "var(--bg-primary)", border: `1px solid ${workshop.color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Cpu size={32} color={workshop.color} />
              </div>
              <div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600, color: workshop.color, background: `${workshop.color}20`, padding: "4px 12px", borderRadius: "100px", display: "inline-block", marginBottom: "12px" }}>
                  {workshop.type}
                </span>
                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2, marginBottom: "12px" }}>{workshop.title}</h2>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", color: "var(--text-secondary)", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem" }}>
                  <span>{workshop.organizer}</span>
                  <span>•</span>
                  <span>{workshop.date}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflowY: "auto", padding: "32px", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div>
              <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px" }}>About this event</h4>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>{workshop.description}</p>
            </div>

            {workshop.topics && workshop.topics.length > 0 && (
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "16px" }}>Topics Covered</h4>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "12px" }}>
                  {workshop.topics.map(t => (
                    <div key={t} style={{ display: "flex", alignItems: "center", gap: "12px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "12px", padding: "12px 16px" }}>
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: workshop.color, flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {workshop.certificate && workshop.hasCertificate && certUrl && (
              <div style={{ marginTop: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)" }}>Participation Certificate</h4>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <a
                      href={certUrl} target="_blank" rel="noopener noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "1px solid var(--card-border)", color: "var(--text-primary)", padding: "8px 16px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none", transition: "background 0.2s" }}
                    >
                      <ExternalLink size={16} /> Open
                    </a>
                    <a
                      href={certUrl} download
                      style={{ display: "flex", alignItems: "center", gap: "8px", background: workshop.color, color: "#000", padding: "8px 16px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none" }}
                    >
                      <Download size={16} /> Download
                    </a>
                  </div>
                </div>
                <div style={{ flex: 1, background: "var(--bg-primary)", borderRadius: "12px", border: "1px solid var(--card-border)", overflow: "hidden", minHeight: "300px" }}>
                  <object data={`${certUrl}#toolbar=0&navpanes=0&scrollbar=0`} type="application/pdf" width="100%" height="100%" style={{ minHeight: "300px", display: "block" }}>
                    <div style={{ padding: "40px", textAlign: "center", color: "var(--text-secondary)" }}>
                      <p>Unable to display PDF natively. <a href={certUrl} target="_blank" rel="noreferrer" style={{ color: workshop.color }}>Click here to view it</a>.</p>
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

function WorkshopCard({ workshop, index, onClick }: { workshop: Workshop; index: number; onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card"
      whileHover={{ y: -8, boxShadow: `0 12px 40px ${workshop.color}40`, borderColor: workshop.color }}
      onClick={onClick}
      style={{ padding: "32px", cursor: "pointer", display: "flex", flexDirection: "column", gap: "20px", height: "100%", transition: "border-color 0.3s ease, box-shadow 0.3s ease", overflow: "hidden", position: "relative" }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ position: "absolute", inset: 0, background: `linear-gradient(45deg, transparent, ${workshop.color}30, transparent)`, zIndex: 0, pointerEvents: "none" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 1 }}>
        <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Cpu size={24} color={workshop.color} />
        </div>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: workshop.color, background: `${workshop.color}20`, padding: "4px 12px", borderRadius: "100px" }}>
          {workshop.type}
        </span>
      </div>

      <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
        <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.2rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "12px" }}>
          {workshop.title}
        </h3>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)", marginBottom: "8px" }}>
          {workshop.organizer}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
          <Calendar size={14} /> {workshop.date}
        </div>
      </div>

      <button style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "none", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, cursor: "pointer", transition: "color 0.2s", marginTop: "auto", paddingTop: "16px", borderTop: "1px solid var(--card-border)" }} onMouseEnter={e => (e.currentTarget.style.color = workshop.color)} onMouseLeave={e => (e.currentTarget.style.color = "var(--text-primary)")}>
        View Details
      </button>
    </motion.div>
  );
}

export function Workshops() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [selected, setSelected] = useState<Workshop | null>(null);

  useEffect(() => {
    fetch("/data/workshops.json")
      .then(res => res.json())
      .then(data => setWorkshops(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section id="workshops" style={{ padding: "100px 0", position: "relative" }}>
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
            Workshops & Events
            <div style={{ position: "absolute", bottom: "-8px", left: "0", width: "60%", height: "3px", background: "var(--accent-purple)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
          {workshops.map((item, idx) => (
            <WorkshopCard key={item.id} workshop={item} index={idx} onClick={() => setSelected(item)} />
          ))}
        </div>
      </div>

      {selected && <WorkshopModal workshop={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
