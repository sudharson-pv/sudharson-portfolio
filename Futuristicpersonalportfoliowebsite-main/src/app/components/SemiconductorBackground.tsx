import { useEffect, useRef } from "react";

export function SemiconductorBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Generate random nodes for particles
    const nodeCount = 50;
    const nodes: Array<{ x: number; y: number; vx: number; vy: number; baseGlow: number }> = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        baseGlow: Math.random() * Math.PI * 2,
      });
    }

    let particleColor = "0, 229, 255";
    const updateThemeColors = () => {
      const theme = document.documentElement.getAttribute("data-theme");
      particleColor = theme === "light" ? "0, 184, 217" : "0, 229, 255";
    };
    updateThemeColors();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "data-theme") {
          updateThemeColors();
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });

    const draw = () => {
      time += 0.005;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node, i) => {
        // Very slow drift
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) node.x = canvas.width;
        if (node.x > canvas.width) node.x = 0;
        if (node.y < 0) node.y = canvas.height;
        if (node.y > canvas.height) node.y = 0;

        // Draw glowing nodes
        const glow = 0.1 + Math.sin(time * 3 + node.baseGlow) * 0.15;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${glow})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${glow * 0.3})`;
        ctx.fill();
        
        // Draw faint connections between close nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${particleColor}, ${(1 - dist / 150) * 0.05})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, []);

  // Use a parallax effect driven by scroll
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          document.body.style.setProperty("--scroll-y", `${scrollY}px`);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        background: "radial-gradient(circle at 50% 0%, var(--bg-secondary) 0%, var(--bg-primary) 100%)",
        overflow: "hidden",
      }}
    >
      {/* CSS variable based parallax layers */}
      <style>{`
        .parallax-layer-1 { transform: translateY(calc(var(--scroll-y, 0px) * -0.2)); }
        .parallax-layer-2 { transform: translateY(calc(var(--scroll-y, 0px) * -0.4)); }
        .parallax-layer-3 { transform: translateY(calc(var(--scroll-y, 0px) * -0.6)); }
      `}</style>

      {/* Layer 5: Soft glow spots */}
      <div style={{ position: "absolute", inset: 0, opacity: "var(--glow-opacity)", transition: "opacity 0.5s ease" }}>
        <div style={{ position: "absolute", top: "10%", left: "15%", width: "40vw", height: "40vw", background: "radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "10%", width: "50vw", height: "50vw", background: "radial-gradient(circle, var(--accent-purple) 0%, transparent 70%)", filter: "blur(80px)" }} />
        <div style={{ position: "absolute", top: "40%", right: "20%", width: "30vw", height: "30vw", background: "radial-gradient(circle, var(--accent-blue) 0%, transparent 70%)", filter: "blur(50px)" }} />
      </div>

      {/* Layer 2: Silicon wafer pattern (circles) */}
      <svg
        className="parallax-layer-1"
        style={{ position: "absolute", inset: -200, width: "calc(100% + 400px)", height: "calc(100% + 400px)", opacity: "calc(var(--particle-opacity) * 0.15)", transition: "opacity 0.5s ease" }}
      >
        <defs>
          <pattern id="wafer" x="0" y="0" width="800" height="800" patternUnits="userSpaceOnUse">
            <circle cx="400" cy="400" r="380" fill="none" stroke="var(--text-secondary)" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="400" cy="400" r="300" fill="none" stroke="var(--text-secondary)" strokeWidth="0.5" />
            <circle cx="400" cy="400" r="200" fill="none" stroke="var(--text-secondary)" strokeWidth="0.5" strokeDasharray="2 4" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#wafer)" />
      </svg>

      {/* Layer 3: Chip floorplan geometry (rectangles and routing) */}
      <svg
        className="parallax-layer-2"
        style={{ position: "absolute", inset: -200, width: "calc(100% + 400px)", height: "calc(100% + 400px)", opacity: "calc(var(--particle-opacity) * 0.2)", transition: "opacity 0.5s ease" }}
      >
        <defs>
          <pattern id="floorplan" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
            {/* Major functional blocks */}
            <rect x="20" y="20" width="120" height="80" fill="none" stroke="var(--accent-cyan)" strokeWidth="1" />
            <rect x="160" y="20" width="220" height="150" fill="none" stroke="var(--accent-blue)" strokeWidth="0.5" />
            <rect x="20" y="120" width="120" height="180" fill="none" stroke="var(--accent-purple)" strokeWidth="0.5" />
            <rect x="160" y="190" width="100" height="110" fill="none" stroke="var(--accent-cyan)" strokeWidth="0.5" />
            <rect x="280" y="190" width="100" height="190" fill="none" stroke="var(--accent-blue)" strokeWidth="0.5" />
            <rect x="20" y="320" width="240" height="60" fill="none" stroke="var(--accent-purple)" strokeWidth="1" />
            
            {/* Routing tracks */}
            <path d="M 140 60 L 160 60" fill="none" stroke="var(--text-secondary)" strokeWidth="0.5" opacity="0.5" style={{ animation: "tracePulse 3s infinite" }} />
            <path d="M 140 80 L 160 80" fill="none" stroke="var(--text-secondary)" strokeWidth="0.5" opacity="0.5" style={{ animation: "tracePulse 4s infinite 1s" }} />
            <path d="M 140 150 L 160 150" fill="none" stroke="var(--text-secondary)" strokeWidth="0.5" opacity="0.5" style={{ animation: "tracePulse 5s infinite 2s" }} />
            <path d="M 140 220 L 160 220" fill="none" stroke="var(--text-secondary)" strokeWidth="0.5" opacity="0.5" style={{ animation: "tracePulse 3.5s infinite 0.5s" }} />
            <path d="M 260 220 L 280 220" fill="none" stroke="var(--text-secondary)" strokeWidth="0.5" opacity="0.5" style={{ animation: "tracePulse 4.5s infinite 1.5s" }} />
            <path d="M 260 260 L 280 260" fill="none" stroke="var(--text-secondary)" strokeWidth="0.5" opacity="0.5" style={{ animation: "tracePulse 3s infinite 2.5s" }} />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#floorplan)" />
      </svg>

      {/* Layer 4: Glowing nodes and particles */}
      <div className="parallax-layer-3" style={{ position: "absolute", inset: -200, width: "calc(100% + 400px)", height: "calc(100% + 400px)", opacity: "var(--particle-opacity)", transition: "opacity 0.5s ease" }}>
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
}
