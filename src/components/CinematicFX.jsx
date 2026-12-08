import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function TiltCard({ children, className = "", glowColor = "#1C69D4" }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 10;
    const rotateX = (0.5 - py) * 10;

    gsap.to(el, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.35,
      ease: "power2.out",
    });
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    gsap.to(el, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative will-change-transform car-sheen ${className}`}
    >
      {/* Dynamic cursor-tracked border spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-10"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${glowColor}26, transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

export default function CinematicFX({ accent = "#1C69D4", modeId = "executive" }) {
  const canvasRef = useRef(null);
  const cursorRingRef = useRef(null);
  const cursorDotRef = useRef(null);

  // 1. Wind-Tunnel Aerodynamic Particle Field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const speedMultiplier = modeId === "sport" ? 2.4 : modeId === "electric" ? 1.5 : 0.9;
    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: Math.random() * 45 + 14,
      speed: (Math.random() * 1.4 + 0.4) * speedMultiplier,
      alpha: Math.random() * 0.28 + 0.06,
      size: Math.random() * 1.5 + 0.5,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.speed;
        if (p.x - p.len > canvas.width) {
          p.x = -p.len;
          p.y = Math.random() * canvas.height;
        }

        const grad = ctx.createLinearGradient(p.x - p.len, p.y, p.x, p.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(1, accent);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = grad;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(p.x - p.len, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [accent, modeId]);

  // 2. Smooth GSAP Magnetic Laser Cursor (Desktop only)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const ring = cursorRingRef.current;
    const dot = cursorDotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2" });

    const onMove = (e) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    const onOver = (e) => {
      if (e.target.closest("button, a, select, input")) {
        gsap.to(ring, { scale: 1.75, borderColor: accent, duration: 0.25 });
      }
    };

    const onOut = (e) => {
      if (e.target.closest("button, a, select, input")) {
        gsap.to(ring, { scale: 1, borderColor: "rgba(255,255,255,0.45)", duration: 0.25 });
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [accent]);

  return (
    <>
      {/* Wind-Tunnel Speed Streaks Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[1] pointer-events-none opacity-80"
        aria-hidden="true"
      />

      {/* Desktop Magnetic Glow Cursor */}
      <div
        ref={cursorRingRef}
        className="hidden lg:block fixed top-0 left-0 w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-white/45 pointer-events-none z-[90] mix-blend-screen"
        style={{ boxShadow: `0 0 22px ${accent}55` }}
      />
      <div
        ref={cursorDotRef}
        className="hidden lg:block fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full pointer-events-none z-[90]"
        style={{ backgroundColor: accent }}
      />
    </>
  );
}