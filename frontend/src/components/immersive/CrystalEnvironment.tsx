import { useEffect, useRef } from "react";

import "../../styles/crystal-environment.css";

// ============================================
// BUDGETBUDDY HOLO 3.0
// Living Crystal Environment
// ============================================

interface CrystalEnvironmentProps {
  enabled?: boolean;
  intensity?: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  phase: number;
  rotation: number;
  color: string;
  crystal: boolean;
}

export default function CrystalEnvironment({
  enabled = true,
  intensity = 65,
}: CrystalEnvironmentProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || !enabled) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const strength = Math.min(
      100,
      Math.max(0, intensity)
    ) / 100;

    if (strength === 0) return;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let lastTime = 0;

    const particles: Particle[] = [];

    const colors = [
      "#F4D99E",
      "#D4B77D",
      "#A9E6D1",
      "#70C9B1",
      "#C6E4ED",
    ];

    // Create floating particles

    const createParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 0.7 + Math.random() * 2.2,
      speed: 5 + Math.random() * 15,
      drift: Math.random() * 12 - 6,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      color:
        colors[
          Math.floor(Math.random() * colors.length)
        ],
      crystal: Math.random() > 0.88,
    });

    // Responsive canvas

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();

      width = bounds.width;
      height = bounds.height;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;

      const count = Math.round(
        (width < 768 ? 45 : 110) * strength
      );

      for (let i = 0; i < count; i++) {
        particles.push(createParticle());
      }
    };

    // Render the living environment

    const draw = (time: number) => {
      const delta = lastTime
        ? Math.min((time - lastTime) / 1000, 0.05)
        : 0;

      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      const reduced = motionPreference.matches;

      for (const particle of particles) {
        if (!reduced) {
          particle.y -= particle.speed * delta;

          particle.x +=
            Math.sin(time * 0.0005 + particle.phase) *
            particle.drift *
            delta;

          particle.rotation += delta * 0.25;
        }

        if (particle.y < -20) {
          particle.y = height + 20;
          particle.x = Math.random() * width;
        }

        if (particle.x < -20) {
          particle.x = width + 20;
        }

        if (particle.x > width + 20) {
          particle.x = -20;
        }

        const shimmer = reduced
          ? 0.7
          : 0.55 +
            Math.sin(
              time * 0.001 + particle.phase
            ) *
              0.35;

        ctx.save();

        ctx.translate(particle.x, particle.y);

        ctx.globalAlpha = shimmer * strength;

        ctx.fillStyle = particle.color;
        ctx.shadowColor = particle.color;
        ctx.shadowBlur = 8;

        if (particle.crystal) {
          // Small geometric crystal fragments

          ctx.rotate(particle.rotation);

          const size = particle.size * 2.3;

          ctx.beginPath();
          ctx.moveTo(0, -size);
          ctx.lineTo(size * 0.65, 0);
          ctx.lineTo(0, size);
          ctx.lineTo(-size * 0.65, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          // Soft floating light particles

          ctx.beginPath();

          ctx.arc(
            0,
            0,
            particle.size,
            0,
            Math.PI * 2
          );

          ctx.fill();
        }

        ctx.restore();
      }

      if (!reduced) {
        animationFrame =
          requestAnimationFrame(draw);
      }
    };

    const restart = () => {
      cancelAnimationFrame(animationFrame);

      lastTime = 0;

      draw(performance.now());
    };

    resize();
    restart();

    const observer = new ResizeObserver(() => {
      resize();
      restart();
    });

    observer.observe(canvas);

    motionPreference.addEventListener(
      "change",
      restart
    );

    return () => {
      cancelAnimationFrame(animationFrame);

      observer.disconnect();

      motionPreference.removeEventListener(
        "change",
        restart
      );
    };
  }, [enabled, intensity]);

  if (!enabled || intensity <= 0) return null;

  return (
    <div
      className="crystal-environment"
      aria-hidden="true"
      style={{
        opacity: Math.min(100, intensity) / 100,
      }}
    >
      {/* Atmospheric lighting */}

      <div className="crystal-ambient-light crystal-light-one" />

      <div className="crystal-ambient-light crystal-light-two" />

      <div className="crystal-ambient-light crystal-light-three" />

      {/* Moving glass reflection */}

      <div className="crystal-atmosphere" />

      {/* Floating particles */}

      <canvas
        ref={canvasRef}
        className="crystal-particle-canvas"
      />
    </div>
  );
}