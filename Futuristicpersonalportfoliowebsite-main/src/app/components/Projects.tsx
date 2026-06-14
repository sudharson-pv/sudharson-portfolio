import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Box, Cpu, CircuitBoard } from "lucide-react";
import { ProjectModal } from "./ProjectModal";

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  "spi-led-matrix": Cpu,
  "i2c-rtl-design": CircuitBoard,
  "cnn-pynq-z2": Box,
};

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

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const [imgError, setImgError] = useState(false);
  const Icon = iconMap[project.id] || Cpu;
  const imgSrc = !imgError && project.thumbnail ? project.thumbnail : project.fallbackImage;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, boxShadow: `0 12px 40px ${project.color}40`, borderColor: project.color }}
      className="glass-card group"
      style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column", cursor: "pointer", height: "100%", transition: "border-color 0.3s ease, box-shadow 0.3s ease" }}
      onClick={onOpen}
    >
      {/* Animated Glowing Border (visible on hover) */}
      <motion.div
        className="card-glow"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ position: "absolute", inset: 0, background: `linear-gradient(45deg, transparent, ${project.color}30, transparent)`, zIndex: 0, pointerEvents: "none" }}
      />
      <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={project.title}
            onError={() => setImgError(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={48} color="var(--text-secondary)" />
          </div>
        )}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 0%, var(--bg-primary) 100%)` }} />
        <div style={{ position: "absolute", bottom: "16px", left: "24px", display: "flex", gap: "8px" }}>
          <Icon size={24} color={project.color} />
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, padding: "24px", display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>
        <div>
          <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "8px", lineHeight: 1.4 }}>
            {project.title}
          </h3>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
            {project.description}
          </p>
        </div>

        <div style={{ marginTop: "auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
            {project.tags.map(tag => (
              <span key={tag} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 500, color: "var(--text-primary)", background: "var(--glass-surface)", border: "1px solid var(--card-border)", borderRadius: "6px", padding: "4px 8px" }}>
                {tag}
              </span>
            ))}
          </div>

          <motion.button 
            style={{ display: "flex", alignItems: "center", gap: "8px", background: "transparent", border: "none", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, cursor: "pointer", transition: "color 0.2s" }} 
            initial="rest"
            whileHover="hover"
            variants={{
              rest: { color: "var(--text-primary)", textShadow: "none" },
              hover: { color: project.color, textShadow: `0 0 8px ${project.color}80` }
            }}
          >
            View Details 
            <motion.div
              variants={{
                rest: { x: 0 },
                hover: { x: 5 }
              }}
            >
              <ArrowRight size={18} />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    fetch("/data/projects.json")
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.error("Error loading projects:", err));
  }, []);

  return (
    <section id="projects" style={{ padding: "100px 0", position: "relative" }}>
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
            Featured Projects
            <div style={{ position: "absolute", bottom: "-8px", left: "0", width: "60%", height: "3px", background: "var(--accent-blue)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onOpen={() => setSelectedProject(project)} />
          ))}
        </div>
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
