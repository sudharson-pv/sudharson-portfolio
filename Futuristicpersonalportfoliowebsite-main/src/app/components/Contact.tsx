import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Linkedin, Github, MapPin, Send } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "sudharsonpv93@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=sudharsonpv93@gmail.com",
    color: "var(--accent-cyan)",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "LinkedIn Profile",
    href: "https://www.linkedin.com/in/p-v-sudharson-62330b28a/",
    color: "var(--accent-blue)",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/sudharson-pv",
    href: "https://github.com/sudharson-pv",
    color: "var(--text-primary)",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tamil Nadu, India",
    href: "#",
    color: "var(--accent-purple)",
  },
];

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        alert("Failed to send message. Please try again later.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Error connecting to server. Please make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" style={{ padding: "100px 0", position: "relative" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>
        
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
            Get In Touch
            <div style={{ position: "absolute", bottom: "-8px", left: "20%", width: "60%", height: "3px", background: "var(--accent-cyan)", borderRadius: "2px" }} />
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }} className="contact-grid">
          {/* Left: Contact Info */}
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "16px" }}>Let's Connect</h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "var(--text-secondary)", marginBottom: "32px", lineHeight: 1.6 }}>
              I'm always open to discussing new opportunities, ideas, or collaborations in the semiconductor and VLSI domain.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {contactLinks.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="glass-card"
                  style={{ display: "flex", alignItems: "center", gap: "20px", padding: "20px", textDecoration: "none", transition: "transform 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "translateX(8px)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "none")}
                >
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <link.icon size={24} color={link.color} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "4px" }}>
                      {link.label}
                    </h4>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", fontWeight: 500, color: "var(--text-primary)" }}>
                      {link.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="glass-card" style={{ padding: "32px" }}>
            {submitted ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", minHeight: "300px", textAlign: "center" }}>
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(0,229,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                  <Send size={32} color="var(--accent-cyan)" />
                </div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "12px" }}>Message Sent!</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "var(--text-secondary)" }}>Thank you for reaching out. I'll get back to you shortly.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{ marginTop: "24px", background: "transparent", border: "1px solid var(--accent-cyan)", color: "var(--accent-cyan)", padding: "10px 24px", borderRadius: "8px", fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600, cursor: "pointer" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", gap: "20px" }}>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--text-primary)" }}>Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      style={{ background: "var(--bg-secondary)", border: "1px solid var(--card-border)", borderRadius: "8px", padding: "12px 16px", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "1rem", outline: "none", transition: "border-color 0.2s" }}
                      onFocus={e => (e.currentTarget.style.borderColor = "var(--accent-cyan)")}
                      onBlur={e => (e.currentTarget.style.borderColor = "var(--card-border)")}
                    />
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--text-primary)" }}>Email</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      style={{ background: "var(--bg-secondary)", border: "1px solid var(--card-border)", borderRadius: "8px", padding: "12px 16px", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "1rem", outline: "none", transition: "border-color 0.2s" }}
                      onFocus={e => (e.currentTarget.style.borderColor = "var(--accent-cyan)")}
                      onBlur={e => (e.currentTarget.style.borderColor = "var(--card-border)")}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--text-primary)" }}>Subject</label>
                  <input
                    required
                    type="text"
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    style={{ background: "var(--bg-secondary)", border: "1px solid var(--card-border)", borderRadius: "8px", padding: "12px 16px", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "1rem", outline: "none", transition: "border-color 0.2s" }}
                    onFocus={e => (e.currentTarget.style.borderColor = "var(--accent-cyan)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "var(--card-border)")}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500, color: "var(--text-primary)" }}>Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    style={{ background: "var(--bg-secondary)", border: "1px solid var(--card-border)", borderRadius: "8px", padding: "12px 16px", color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "1rem", outline: "none", transition: "border-color 0.2s", resize: "vertical" }}
                    onFocus={e => (e.currentTarget.style.borderColor = "var(--accent-cyan)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "var(--card-border)")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "var(--accent-cyan)", color: "#000", border: "none", borderRadius: "8px", padding: "14px", fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, transition: "transform 0.2s", marginTop: "8px" }}
                  onMouseEnter={e => { if(!loading) e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { if(!loading) e.currentTarget.style.transform = "none"; }}
                >
                  {loading ? "Sending..." : <><Send size={18} /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
