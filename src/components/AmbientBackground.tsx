import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

/**
 * A quiet, luxurious animated backdrop: a slow gold/plum gradient wash
 * plus a soft field of drifting, twinkling particles on a canvas.
 * Stays mounted behind every scene of the experience.
 */
export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const count = Math.min(90, Math.floor((width * height) / 18000));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + 0.3,
      speed: Math.random() * 0.12 + 0.02,
      drift: (Math.random() - 0.5) * 0.15,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    let t = 0;

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      for (const p of particles) {
        t = performance.now();
        const twinkle = (Math.sin(t * p.twinkleSpeed + p.twinklePhase) + 1) / 2;
        const alpha = 0.08 + twinkle * 0.32;
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(154, 122, 58, ${alpha.toFixed(3)})`;
        ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx!.fill();

        if (!prefersReducedMotion) {
          p.y -= p.speed;
          p.x += p.drift;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }
      }
      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      {/* Base gradient wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(230,214,176,0.65) 0%, rgba(250,246,236,0) 60%), radial-gradient(ellipse 70% 50% at 15% 100%, rgba(184,147,74,0.14) 0%, rgba(250,246,236,0) 60%), radial-gradient(ellipse 70% 50% at 85% 100%, rgba(201,160,141,0.14) 0%, rgba(250,246,236,0) 60%), #faf6ec",
        }}
      />
      {/* Slow-moving aurora blobs */}
      <div className="absolute -left-1/4 top-[-10%] h-[60vh] w-[60vh] rounded-full bg-plum-light/50 blur-[120px] animate-[drift1_26s_ease-in-out_infinite]" />
      <div className="absolute right-[-15%] top-[20%] h-[50vh] w-[50vh] rounded-full bg-gold/15 blur-[130px] animate-[drift2_32s_ease-in-out_infinite]" />
      <div className="absolute bottom-[-15%] left-[20%] h-[45vh] w-[45vh] rounded-full bg-rose/15 blur-[130px] animate-[drift3_30s_ease-in-out_infinite]" />

      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 90% at 50% 50%, rgba(0,0,0,0) 55%, rgba(214,193,145,0.35) 100%)",
        }}
      />

      <style>{`
        @keyframes drift1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(6%, 8%) scale(1.12); }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-8%, 6%) scale(1.08); }
        }
        @keyframes drift3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(5%, -6%) scale(1.15); }
        }
      `}</style>
    </div>
  );
}
