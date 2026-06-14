import { motion } from "motion/react";
import { Cpu, Target, Zap } from "lucide-react";

export function About() {
  return (
    <section id="about" style={{ padding: "100px 0", position: "relative" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 2rem" }}>
        
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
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
            About
            <div style={{ position: "absolute", bottom: "-8px", left: "0", width: "60%", height: "3px", background: "var(--accent-cyan)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card"
          style={{ display: "flex", flexDirection: "column", gap: "24px" }}
        >
          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.125rem", color: "var(--text-secondary)", lineHeight: 1.8 }}
          >
            I am <strong style={{ color: "var(--text-primary)" }}>Sudharson P V</strong>, an Electronics Engineering student specializing in VLSI Design & Technology.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.125rem", color: "var(--text-secondary)", lineHeight: 1.8 }}
          >
            My interests include <strong style={{ color: "var(--text-primary)" }}>RTL Design, FPGA Development, Logic Synthesis, Static Timing Analysis, Physical Design, and Semiconductor Systems</strong>.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.125rem", color: "var(--text-secondary)", lineHeight: 1.8 }}
          >
            I aim to contribute to next-generation ASIC and semiconductor technologies through innovative digital hardware design.
          </motion.p>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.2, delayChildren: 0.5 } }
            }}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "24px", marginTop: "32px" }}
          >
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 30px rgba(0, 229, 255, 0.2)", borderColor: "var(--accent-cyan)" }}
              transition={{ duration: 0.3 }}
              style={{ display: "flex", alignItems: "flex-start", gap: "16px", background: "var(--glass-surface)", padding: "20px", borderRadius: "12px", border: "1px solid var(--card-border)", cursor: "default" }}
            >
              <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                <Cpu color="var(--accent-cyan)" size={24} style={{ marginTop: "2px" }} />
              </motion.div>
              <div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "8px" }}>Hardware Architecture</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>Developing efficient RTL structures for ASIC and FPGA targets.</p>
              </div>
            </motion.div>
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)", borderColor: "var(--accent-blue)" }}
              transition={{ duration: 0.3 }}
              style={{ display: "flex", alignItems: "flex-start", gap: "16px", background: "var(--glass-surface)", padding: "20px", borderRadius: "12px", border: "1px solid var(--card-border)", cursor: "default" }}
            >
              <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                <Zap color="var(--accent-blue)" size={24} style={{ marginTop: "2px" }} />
              </motion.div>
              <div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "8px" }}>Timing & Physical</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>Ensuring timing closure and clean physical implementation.</p>
              </div>
            </motion.div>
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 30px rgba(139, 92, 246, 0.2)", borderColor: "var(--accent-purple)" }}
              transition={{ duration: 0.3 }}
              style={{ display: "flex", alignItems: "flex-start", gap: "16px", background: "var(--glass-surface)", padding: "20px", borderRadius: "12px", border: "1px solid var(--card-border)", cursor: "default" }}
            >
              <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                <Target color="var(--accent-purple)" size={24} style={{ marginTop: "2px" }} />
              </motion.div>
              <div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "8px" }}>System Level</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>Integrating AI accelerators and complex IP blocks into SoCs.</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
