"use client";

import { useEffect, useRef } from "react";
import styles from "./TerrainMesh3D.module.scss";

interface TerrainMesh3DProps {
  variant?: "hero" | "demonstration";
}

function getElevation(nx: number, nz: number): number {
  // Deterministic river-valley floodplain flanked by asymmetric ridges
  const valley = Math.exp(-Math.pow((nx - 0.08 * Math.sin(nz * 2.1)) * 2.2, 2));
  const ridgeLeft = 0.72 * Math.exp(-Math.pow((nx + 0.62) * 2.1, 2));
  const ridgeRight = 0.88 * Math.exp(-Math.pow((nx - 0.68) * 1.9, 2));
  const harmonic =
    0.16 * Math.sin(nx * 4.2 + nz * 2.4) * Math.cos(nz * 3.1 - nx * 1.4) +
    0.07 * Math.sin(nx * 9.5 - nz * 6.2);
  return Math.max(0.02, ridgeLeft + ridgeRight + harmonic + 0.28 - valley * 0.44);
}

export function TerrainMesh3D({ variant = "hero" }: TerrainMesh3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrameId = 0;
    let time = 0;
    let currentYaw = 0.42;
    let currentPitch = 0.56;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const cols = variant === "hero" ? 44 : 38;
    const rows = variant === "hero" ? 34 : 28;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric radial backdrop glow behind terrain
      const glow = ctx.createRadialGradient(
        w * 0.52,
        h * 0.48,
        w * 0.04,
        w * 0.52,
        h * 0.5,
        w * 0.55
      );
      glow.addColorStop(0, "rgba(200, 155, 110, 0.09)");
      glow.addColorStop(0.45, "rgba(91, 155, 213, 0.05)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const targetYaw = pointerRef.current.active
        ? 0.42 + pointerRef.current.x * 0.16
        : 0.42 + Math.sin(time * 0.35) * 0.06;
      const targetPitch = pointerRef.current.active
        ? 0.56 - pointerRef.current.y * 0.1
        : 0.56 + Math.cos(time * 0.25) * 0.03;

      currentYaw += (targetYaw - currentYaw) * 0.08;
      currentPitch += (targetPitch - currentPitch) * 0.08;

      const cosY = Math.cos(currentYaw);
      const sinY = Math.sin(currentYaw);
      const cosP = Math.cos(currentPitch);
      const sinP = Math.sin(currentPitch);

      const scale = Math.min(w, h) * (variant === "hero" ? 0.56 : 0.6);
      const fov = 3.2;

      const project = (nx: number, ny: number, nz: number) => {
        const rx = nx * cosY - nz * sinY;
        const rz1 = nx * sinY + nz * cosY;
        const ry = ny * cosP - rz1 * sinP;
        const rz = ny * sinP + rz1 * cosP;
        const perspective = fov / (fov + rz + 1.8);
        return {
          x: w * 0.52 + rx * scale * perspective,
          y: h * 0.62 - ry * scale * perspective,
          depth: rz,
          elev: ny,
        };
      };

      const grid: Array<Array<ReturnType<typeof project>>> = [];
      for (let r = 0; r < rows; r++) {
        const nz = (r / (rows - 1)) * 2 - 1;
        const rowPoints: Array<ReturnType<typeof project>> = [];
        for (let c = 0; c < cols; c++) {
          const nx = (c / (cols - 1)) * 2 - 1;
          const elev = getElevation(nx, nz);
          rowPoints.push(project(nx, elev * 0.52, nz));
        }
        grid.push(rowPoints);
      }

      // Draw longitudinal ridge lines (primary contour feel)
      for (let r = 0; r < rows; r++) {
        const row = grid[r];
        const rowFade = 1 - Math.abs((r / (rows - 1)) * 2 - 1) * 0.55;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const pt = row[c];
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        const avgElev = row.reduce((acc, p) => acc + p.elev, 0) / cols;
        if (avgElev < 0.14) {
          ctx.strokeStyle = `rgba(91, 155, 213, ${0.42 * rowFade})`;
        } else {
          ctx.strokeStyle = `rgba(245, 245, 247, ${0.14 + rowFade * 0.24})`;
        }
        ctx.lineWidth = r % 4 === 0 ? 1.15 : 0.75;
        ctx.stroke();
      }

      // Draw sparse cross-mesh lines for 3D DEM structure
      for (let c = 0; c < cols; c += 3) {
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const pt = grid[r][c];
          if (r === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.065)";
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // Highlight valley thalweg / floodplain corridor
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const nz = (r / (rows - 1)) * 2 - 1;
        const valleyNx = 0.08 * Math.sin(nz * 2.1);
        const elev = getElevation(valleyNx, nz);
        const pt = project(valleyNx, elev * 0.52 + 0.008, nz);
        if (r === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = "rgba(91, 155, 213, 0.85)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Highlight ridge contour crest nodes subtly
      for (let r = 4; r < rows - 4; r += 6) {
        for (let c = 4; c < cols - 4; c += 8) {
          const pt = grid[r][c];
          if (pt.elev > 0.32) {
            ctx.fillStyle = "rgba(200, 155, 110, 0.78)";
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!reducedMotion) {
        time += 0.016;
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [variant]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny, active: true };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div className={styles.container}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label="Interactive schematic terrain surface; no measured elevations or specific location are represented"
      />
      {variant === "demonstration" ? (
        <div className={styles.hud}>
          <span className={styles.hudItem}>SCHEMATIC TERRAIN · DEM STYLE</span>
          <span className={styles.hudItem}>MOVE POINTER TO ORBIT</span>
        </div>
      ) : null}
    </div>
  );
}
