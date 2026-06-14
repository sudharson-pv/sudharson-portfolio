import { motion } from "motion/react";

const skillsList = [
  "RTL Design",
  "Verilog",
  "SystemVerilog",
  "FPGA Design",
  "ASIC Design",
  "Logic Synthesis",
  "STA",
  "Physical Design",
  "Cadence Innovus",
  "Cadence Genus",
  "Synopsys Design Compiler",
  "Synopsys VCS",
  "Synopsys Verdi",
  "Vivado",
  "Linux",
  "WSL",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
};

export function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 0", position: "relative" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 2rem" }}>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "60px", textAlign: "center" }}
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
            Technical Skills
            <div style={{ position: "absolute", bottom: "-8px", left: "20%", width: "60%", height: "3px", background: "var(--accent-cyan)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}
        >
          {skillsList.map((skill, i) => (
            <motion.div
              key={skill}
              variants={itemVariants}
              whileHover={{ 
                y: -4, 
                borderColor: "var(--accent-cyan)", 
                color: "var(--accent-cyan)",
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              style={{
                background: "var(--glass-surface)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--card-border)",
                borderRadius: "100px",
                padding: "12px 24px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "1rem",
                fontWeight: 500,
                color: "var(--text-primary)",
                cursor: "default",
                transition: "border-color 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              {skill}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
