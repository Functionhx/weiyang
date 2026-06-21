"use client";

import { useEffect, useRef } from "react";

/**
 * Gentle drifting "stardust" motes for the warm light theme — soft gold &
 * lavender specks at low opacity, slow upward drift. Respects
 * prefers-reduced-motion.
 */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; r: number; a: number; vy: number; tw: number };
    let particles: P[] = [];
    const COLORS = ["212,165,116", "232,224,240", "245,230,216"];

    function init() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(140, Math.floor((w * h) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.6,
        a: Math.random() * 0.35 + 0.12,
        vy: -(Math.random() * 0.18 + 0.04),
        tw: Math.random() * Math.PI * 2,
      }));
    }

    let raf = 0;
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        if (!reduced) {
          p.y += p.vy;
          p.tw += 0.015;
          if (p.y < -5) {
            p.y = h + 5;
            p.x = Math.random() * w;
          }
        }
        const tw = reduced ? 1 : 0.5 + 0.5 * Math.sin(p.tw);
        const color = COLORS[Math.floor(p.r) % COLORS.length];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${p.a * tw})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${color},0.5)`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!reduced) raf = requestAnimationFrame(frame);
    }

    function onResize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      init();
      if (reduced) frame();
    }

    init();
    frame();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 h-full w-full" aria-hidden="true" />;
}
