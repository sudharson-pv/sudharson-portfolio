import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, X, CheckCircle } from "lucide-react";

interface Achievement {
  id: string;
  title: string;
  date: string;
  badge?: string;
  stat?: string;
  color: string;
  description: string;
  fullDescription?: string;
  bullets?: string[];
  timeline?: { phase: string; desc: string }[];
}

function AchievementDetailModal({ achievement, onClose }: { achievement: Achievement; onClose: () => void }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; };
  }, [onClose]);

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
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          onClick={e => e.stopPropagation()}
          style={{ background: "var(--bg-secondary)", border: "1px solid var(--card-border)", borderRadius: "24px", width: "100%", maxWidth: "800px", maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 32px 64px rgba(0,0,0,0.5)" }}
        >
          {/* Header */}
          <div style={{ padding: "32px", borderBottom: "1px solid var(--card-border)", background: `linear-gradient(to bottom, ${achievement.color}10 0%, transparent 100%)`, position: "relative", flexShrink: 0 }}>
            <button onClick={onClose} style={{ position: "absolute", top: "24px", right: "24px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "8px", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-secondary)", transition: "all 0.2s" }}
            onMouseEnter={e => { (e.currentTarget.style.color = "var(--text-primary)"); (e.currentTarget.style.background = "rgba(255,255,255,0.1)"); }}
            onMouseLeave={e => { (e.currentTarget.style.color = "var(--text-secondary)"); (e.currentTarget.style.background = "var(--glass-surface)"); }}>
              <X size={20} />
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "24px", paddingRight: "48px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "16px", background: "var(--bg-primary)", border: `1px solid ${achievement.color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Trophy size={32} color={achievement.color} />
              </div>
              <div>
                {achievement.badge && (
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: achievement.color, background: `${achievement.color}20`, padding: "4px 10px", borderRadius: "100px", display: "inline-block", marginBottom: "8px" }}>
                    {achievement.badge}
                  </span>
                )}
                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.75rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2, marginBottom: "8px" }}>{achievement.title}</h2>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)" }}>{achievement.date}</span>
                  {achievement.stat && <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: achievement.color, fontWeight: 500 }}>• {achievement.stat}</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflowY: "auto", padding: "32px", display: "flex", flexDirection: "column", gap: "32px" }}>
            <div>
              <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "12px" }}>Overview</h4>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>{achievement.fullDescription || achievement.description}</p>
            </div>

            {achievement.bullets && achievement.bullets.length > 0 && (
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "16px" }}>Highlights</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "12px" }}>
                  {achievement.bullets.map(b => (
                    <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: "12px", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "12px", padding: "16px" }}>
                      <CheckCircle size={18} color={achievement.color} style={{ marginTop: "2px", flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {achievement.timeline && achievement.timeline.length > 0 && (
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "20px" }}>Timeline</h4>
                <div style={{ position: "relative", paddingLeft: "24px" }}>
                  <div style={{ position: "absolute", left: "11px", top: 0, bottom: 0, width: "2px", background: "var(--card-border)" }} />
                  {achievement.timeline.map((t, i) => (
                    <div key={t.phase} style={{ display: "flex", gap: "20px", marginBottom: "24px", position: "relative" }}>
                      <div style={{ position: "absolute", left: "-24px", top: "6px", width: "10px", height: "10px", borderRadius: "50%", background: achievement.color, border: "2px solid var(--bg-secondary)", zIndex: 1 }} />
                      <div>
                        <h5 style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>{t.phase}</h5>
                        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>{t.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function AchievementCard({ achievement, index, onClick }: { achievement: Achievement; index: number; onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card"
      whileHover={{ y: -8, boxShadow: `0 12px 40px ${achievement.color}40`, borderColor: achievement.color }}
      style={{ padding: "32px", cursor: "pointer", display: "flex", flexDirection: "column", gap: "20px", transition: "border-color 0.3s ease, box-shadow 0.3s ease", overflow: "hidden", position: "relative" }}
      onClick={onClick}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ position: "absolute", inset: 0, background: `linear-gradient(45deg, transparent, ${achievement.color}30, transparent)`, zIndex: 0, pointerEvents: "none" }}
      />
      <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
        <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Trophy size={24} color={achievement.color} />
        </div>
        {achievement.badge && (
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: achievement.color, background: `${achievement.color}20`, padding: "4px 10px", borderRadius: "100px" }}>
            {achievement.badge}
          </span>
        )}
      </div>

      <div style={{ position: "relative", zIndex: 1, flex: 1 }}>
        <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.4, marginBottom: "8px" }}>
          {achievement.title}
        </h3>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "12px" }}>
          {achievement.date}
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {achievement.description}
        </p>
      </div>

      <button style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "none", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", transition: "color 0.2s", marginTop: "auto" }} onMouseEnter={e => (e.currentTarget.style.color = achievement.color)} onMouseLeave={e => (e.currentTarget.style.color = "var(--text-primary)")}>
        Read More
      </button>
    </motion.div>
  );
}

export function Achievements() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [selected, setSelected] = useState<Achievement | null>(null);

  useEffect(() => {
    fetch("/data/achievements.json")
      .then(res => res.json())
      .then(data => setAchievements(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section id="achievements" style={{ padding: "100px 0", position: "relative" }}>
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
            Achievements
            <div style={{ position: "absolute", bottom: "-8px", left: "0", width: "60%", height: "3px", background: "var(--accent-purple)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
          {achievements.map((item, idx) => (
            <AchievementCard key={item.id} achievement={item} index={idx} onClick={() => setSelected(item)} />
          ))}
        </div>
      </div>

      {selected && <AchievementDetailModal achievement={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
