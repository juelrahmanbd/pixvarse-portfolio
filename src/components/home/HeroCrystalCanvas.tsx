"use client";

import { useEffect, useRef } from "react";

export function HeroCrystalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let pointerX = 0.5;
    let frame = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = Math.min(parent.clientWidth, 1440);
      canvas.height = Math.min(parent.clientHeight, 560);
    };
    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = (e.clientX - rect.left) / rect.width;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // 4x4 Bayer matrix for signature dithered crystal mountain aesthetic
    const bayer4 = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ];

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      const step = 5;
      const time = prefersReducedMotion ? 0 : frame * 0.018;
      const shiftX = (pointerX - 0.5) * 32;

      // Mountain ridge profile function
      const ridgeHeight = (nx: number) => {
        const p1 = Math.exp(-Math.pow((nx - 0.24) / 0.085, 2)) * 0.52;
        const p2 = Math.exp(-Math.pow((nx - 0.46) / 0.11, 2)) * 0.78;
        const p3 = Math.exp(-Math.pow((nx - 0.65) / 0.13, 2)) * 0.92;
        const p4 = Math.exp(-Math.pow((nx - 0.82) / 0.09, 2)) * 0.58;
        const micro =
          Math.sin(nx * 44 + time * 0.3) * 0.03 +
          Math.cos(nx * 95 - time * 0.2) * 0.015;
        return Math.min(0.95, p1 + p2 + p3 + p4 + micro);
      };

      // Crystal facet zones
      const crystal1 = (nx: number, ny: number) =>
        nx > 0.16 && nx < 0.29 && ny > 0.42 && ny < 0.85 && Math.abs((nx - 0.22) * 1.4 + (ny - 0.6)) < 0.16;
      const crystal2 = (nx: number, ny: number) =>
        nx > 0.37 && nx < 0.54 && ny > 0.22 && ny < 0.66 && Math.abs((nx - 0.45) * 1.1 - (ny - 0.42)) < 0.2;

      for (let y = 20; y < h; y += step) {
        const ny = y / h;
        for (let x = 20; x < w - 20; x += step) {
          const nx = (x - shiftX * (1 - ny)) / w;
          if (nx < 0.08 || nx > 0.92) continue;

          const topNy = 1 - ridgeHeight(nx);
          if (ny < topNy) continue;

          // Fade cleanly toward bottom
          const depth = (ny - topNy) / Math.max(0.08, 1 - topNy);
          const edgeFade = Math.min(1, Math.min((nx - 0.08) * 6, (0.92 - nx) * 6));
          const verticalFade = Math.max(0, 1 - Math.pow(ny, 1.8));
          const slopeShading = Math.sin(nx * 55 + ny * 18) * 0.22 + 0.52;

          let intensity = (1 - depth * 0.65) * slopeShading * edgeFade * verticalFade;
          const isCrystal = crystal1(nx, ny) || crystal2(nx, ny);
          if (isCrystal) {
            intensity = Math.min(1, intensity + 0.42 + Math.sin(time + nx * 20) * 0.08);
          }

          const bx = ((x / step) | 0) & 3;
          const by = ((y / step) | 0) & 3;
          const threshold = (bayer4[by][bx] + 0.5) / 16;

          if (intensity > threshold * 0.82) {
            if (isCrystal) {
              const shimmer = Math.sin(time * 1.4 + nx * 18 + ny * 12);
              if (shimmer > 0.35) {
                ctx.fillStyle = "rgba(250, 250, 255, 0.92)";
              } else if (shimmer > -0.2) {
                ctx.fillStyle = "rgba(167, 139, 250, 0.85)";
              } else {
                ctx.fillStyle = "rgba(244, 114, 182, 0.72)";
              }
            } else {
              const alpha = Math.min(0.85, intensity * 0.9);
              const l = Math.round(130 + intensity * 110);
              ctx.fillStyle = `rgba(${l}, ${l}, ${Math.min(255, l + 16)}, ${alpha.toFixed(2)})`;
            }
            ctx.fillRect(x, y, 2.5, 2.5);
          }
        }
      }

      if (!prefersReducedMotion) {
        frame++;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full opacity-95"
    />
  );
}
