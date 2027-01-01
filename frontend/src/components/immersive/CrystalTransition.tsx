import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import "../../styles/crystal-transition.css";

// ============================================
// BUDGETBUDDY HOLO 3.0
// Magical Crystal Navigation
// ============================================

interface CrystalTransitionProps {
  enabled?: boolean;
  intensity?: number;
}

interface CrystalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  life: number;
  color: string;
}

export default function CrystalTransition({
  enabled = true,
  intensity = 65,
}: CrystalTransitionProps) {
  const location = useLocation();

  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const previousPath = useRef(location.pathname);

  const origin = useRef<{
    x: number;
    y: number;
    time: number;
  } | null>(null);

  // ============================================
  // Capture the navigation interaction
  // ============================================

  useEffect(() => {
    const captureClick = (event: MouseEvent) => {
      if (event.detail === 0) {
        origin.current = null;
        return;
      }

      origin.current = {
        x: event.clientX,
        y: event.clientY,
        time: performance.now(),
      };
    };

    window.addEventListener(
      "click",
      captureClick,
      true
    );

    return () => {
      window.removeEventListener(
        "click",
        captureClick,
        true
      );
    };
  }, []);

  // ============================================
  // Trigger animation when the page changes
  // ============================================

  useEffect(() => {
    const changed =
      previousPath.current !== location.pathname;

    previousPath.current = location.pathname;

    if (!changed || !enabled || intensity <= 0) {
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionPreference.matches) return;

    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const dpr = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const strength =
      Math.min(100, Math.max(0, intensity)) / 100;

    const recentClick =
      origin.current &&
      performance.now() - origin.current.time < 500
        ? origin.current
        : null;

    const centerX =
      recentClick?.x ?? width / 2;

    const centerY =
      recentClick?.y ?? height / 2;

    origin.current = null;

    const particles: CrystalParticle[] = [];

    const colors = [
      "#F9E5B5",
      "#D4B77D",
      "#A7EBD5",
      "#76CBB4",
      "#C4E5F2",
      "#FFFFFF",
    ];

    // ============================================
    // Generate crystal fragments
    // ============================================

      const count = Math.round(
          (width < 768 ? 45 : 100) * strength
      );

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;

      const speed = 80 + Math.random() * 450;

      particles.push({
        x: centerX,
        y: centerY,

        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,

        size: 1 + Math.random() * 4,

        rotation: Math.random() * Math.PI * 2,

        spin: Math.random() * 5 - 2.5,

        life: 0.65 + Math.random() * 0.35,

        color:
          colors[
            Math.floor(Math.random() * colors.length)
          ],
      });
    }

    let frame = 0;
    let previousTime = performance.now();

    const startTime = previousTime;
    const duration = 1200;

    // ============================================
    // Animate the magical transition
    // ============================================

    const draw = (time: number) => {
      if (motionPreference.matches) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      const delta = Math.min(
        (time - previousTime) / 1000,
        0.05
      );

      previousTime = time;

      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      ctx.clearRect(0, 0, width, height);

      // Expanding golden light wave

      const radius =
        20 + progress * Math.hypot(width, height);

      ctx.beginPath();

      ctx.arc(
        centerX,
        centerY,
        radius,
        0,
        Math.PI * 2
      );

      ctx.strokeStyle = `rgba(
        244, 218, 160,
        ${(1 - progress) * strength * 0.65}
      )`;

      ctx.lineWidth = 3;
      ctx.stroke();

      // Soft magical glow

      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        100 + progress * 500
      );

      glow.addColorStop(
        0,
        `rgba(248, 225, 175, ${
          (1 - progress) * strength * 0.3
        })`
      );

      glow.addColorStop(
        1,
        "rgba(248, 225, 175, 0)"
      );

      ctx.fillStyle = glow;

      ctx.fillRect(0, 0, width, height);

      // Floating crystal fragments

      for (const particle of particles) {
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        particle.vx *= Math.pow(0.97, delta * 60);
        particle.vy *= Math.pow(0.97, delta * 60);

        particle.rotation += particle.spin * delta;

        particle.life -= delta * 0.9;

        if (particle.life <= 0) continue;

        ctx.save();

        ctx.translate(particle.x, particle.y);

        ctx.rotate(particle.rotation);

        ctx.globalAlpha = Math.min(
          1,
          particle.life
        );

        ctx.fillStyle = particle.color;

        ctx.shadowColor = particle.color;
        ctx.shadowBlur = 12;

        const size = particle.size;

        ctx.beginPath();

        ctx.moveTo(0, -size * 1.8);
        ctx.lineTo(size, 0);
        ctx.lineTo(0, size * 1.8);
        ctx.lineTo(-size, 0);

        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      if (progress < 1) {
        frame = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);

      ctx.clearRect(0, 0, width, height);
    };
  }, [location.pathname, enabled, intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="crystal-transition-canvas"
      aria-hidden="true"
    />
  );
}