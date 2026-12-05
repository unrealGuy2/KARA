"use client";

import { useEffect, useRef } from "react";
import type { PlateMode } from "@/data/homepageData";
import { TerrainMesh3D } from "@/components/domain/TerrainMesh3D/TerrainMesh3D";
import styles from "./SpatialDemonstrationCanvas.module.scss";

interface SpatialDemonstrationCanvasProps {
  mode: PlateMode;
}

function NdviSatelliteCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let sweep = 0.25;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      const cols = 22;
      const rows = 14;
      const padX = w * 0.08;
      const padY = h * 0.12;
      const gridW = w - padX * 2;
      const gridH = h - padY * 2;
      const cellW = gridW / cols;
      const cellH = gridH / rows;

      // Render multi-spectral NDVI mosaic cells
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = padX + c * cellW;
          const y = padY + r * cellH;
          const nx = c / cols;
          const ny = r / rows;

          // Synthetic stress pocket in upper-right management block
          const distStress = Math.hypot(nx - 0.7, ny - 0.36);
          const wave = 0.5 + 0.5 * Math.sin(nx * 6.2 + ny * 4.8);
          const ndvi =
            distStress < 0.22
              ? 0.28 + distStress * 0.9
              : 0.62 + wave * 0.25;

          const isAfterSweep = nx < sweep;
          let fill: string;
          if (ndvi < 0.46) {
            fill = isAfterSweep
              ? "rgba(208, 120, 90, 0.68)"
              : "rgba(200, 155, 110, 0.28)";
          } else if (ndvi < 0.72) {
            fill = isAfterSweep
              ? "rgba(104, 163, 131, 0.45)"
              : "rgba(104, 163, 131, 0.24)";
          } else {
            fill = isAfterSweep
              ? "rgba(104, 163, 131, 0.76)"
              : "rgba(104, 163, 131, 0.32)";
          }

          ctx.fillStyle = fill;
          ctx.fillRect(x + 1, y + 1, Math.max(1, cellW - 2), Math.max(1, cellH - 2));
        }
      }

      // Field polygon boundaries
      ctx.strokeStyle = "rgba(245, 245, 247, 0.58)";
      ctx.lineWidth = 1.25;
      ctx.strokeRect(padX, padY, gridW * 0.48, gridH);
      ctx.strokeRect(padX + gridW * 0.51, padY, gridW * 0.49, gridH);

      // Highlighted anomaly zone
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(208, 120, 90, 0.95)";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(
        padX + gridW * 0.54,
        padY + gridH * 0.14,
        gridW * 0.32,
        gridH * 0.44
      );
      ctx.restore();

      // Temporal sweep cursor
      const sweepX = padX + gridW * sweep;
      ctx.strokeStyle = "rgba(245, 245, 247, 0.8)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sweepX, padY - 10);
      ctx.lineTo(sweepX, padY + gridH + 10);
      ctx.stroke();

      if (!reducedMotion) {
        sweep = (sweep + 0.0028) % 1;
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={styles.container}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        aria-label="Multi-temporal Sentinel-2 NDVI grid visualisation"
      />
      <div className={styles.hud}>
        <span className={styles.hudItem}>SENTINEL-2 L2A · 10M NDVI</span>
        <span className={styles.hudItem}>TEMPORAL ANOMALY COMPOSITE</span>
      </div>
    </div>
  );
}

function ParcelStackCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let phase = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;
      const rx = Math.min(w * 0.32, 200);
      const ry = rx * 0.42;
      const floatOffset = reducedMotion ? 0 : Math.sin(phase) * 4;

      const drawIsoLayer = (
        offsetY: number,
        stroke: string,
        fill: string,
        label: string
      ) => {
        const y = cy + offsetY;
        ctx.beginPath();
        ctx.moveTo(cx, y - ry);
        ctx.lineTo(cx + rx, y);
        ctx.lineTo(cx, y + ry);
        ctx.lineTo(cx - rx, y);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.fillStyle = "rgba(161, 166, 176, 0.85)";
        ctx.font = '10px "IBM Plex Mono", monospace';
        ctx.fillText(label, cx + rx * 0.62, y + ry * 0.52);
      };

      // Layer 1: Elevation & Slope Base
      drawIsoLayer(
        68 - floatOffset * 0.4,
        "rgba(200, 155, 110, 0.55)",
        "rgba(200, 155, 110, 0.06)",
        "DEM SLOPE"
      );

      // Layer 2: Hydrography & Landcover Constraints
      drawIsoLayer(
        0,
        "rgba(91, 155, 213, 0.65)",
        "rgba(91, 155, 213, 0.08)",
        "HYDRO & COVER"
      );

      // Drainage trace on middle layer
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.55, cy - ry * 0.25);
      ctx.quadraticCurveTo(cx, cy + ry * 0.15, cx + rx * 0.45, cy - ry * 0.15);
      ctx.strokeStyle = "rgba(91, 155, 213, 0.9)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Layer 3: Cadastral Parcel Intersection
      drawIsoLayer(
        -68 + floatOffset * 0.6,
        "rgba(245, 245, 247, 0.72)",
        "rgba(245, 245, 247, 0.05)",
        "PARCEL ETL"
      );

      // Highlighted parcel polygons on top layer
      const topY = cy - 68 + floatOffset * 0.6;
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.28, topY - ry * 0.1);
      ctx.lineTo(cx + rx * 0.05, topY - ry * 0.35);
      ctx.lineTo(cx + rx * 0.25, topY + ry * 0.05);
      ctx.lineTo(cx - rx * 0.08, topY + ry * 0.26);
      ctx.closePath();
      ctx.fillStyle = "rgba(208, 120, 90, 0.26)";
      ctx.fill();
      ctx.strokeStyle = "rgba(208, 120, 90, 0.95)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Vertical spatial intersection rays
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
      ctx.lineWidth = 1;
      [
        [cx, topY - ry, cx, cy + 68 - floatOffset * 0.4 - ry],
        [cx - rx * 0.28, topY - ry * 0.1, cx - rx * 0.28, cy + 68 - floatOffset * 0.4 - ry * 0.1],
        [cx + rx * 0.25, topY + ry * 0.05, cx + rx * 0.25, cy + 68 - floatOffset * 0.4 + ry * 0.05],
      ].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });
      ctx.restore();

      if (!reducedMotion) {
        phase += 0.025;
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={styles.container}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        aria-label="3D stacked geospatial layer intersection visualisation"
      />
      <div className={styles.hud}>
        <span className={styles.hudItem}>MULTI-LAYER SPATIAL ETL</span>
        <span className={styles.hudItem}>CADASTRAL + DEM + HYDRO</span>
      </div>
    </div>
  );
}

export function SpatialDemonstrationCanvas({ mode }: SpatialDemonstrationCanvasProps) {
  if (mode === "terrain") {
    return <TerrainMesh3D variant="demonstration" />;
  }
  if (mode === "ndvi") {
    return <NdviSatelliteCanvas />;
  }
  return <ParcelStackCanvas />;
}
