import type { PlateMode } from "@/data/homepageData";
import styles from "./CartographicPlateVisual.module.scss";

interface CartographicPlateVisualProps {
  mode: PlateMode;
  compact?: boolean;
}

export function CartographicPlateVisual({
  mode,
  compact = false,
}: CartographicPlateVisualProps) {
  return (
    <div className={`${styles.wrapper} ${compact ? styles.compact : ""}`}>
      <svg
        viewBox="0 0 640 380"
        className={styles.svg}
        role="img"
        aria-label={
          mode === "terrain"
            ? "Illustrative cartographic schema showing elevation contours and a drainage corridor; no site measurements"
            : mode === "ndvi"
              ? "Illustrative vegetation-index grid schema; no satellite-derived findings"
              : "Illustrative parcel overlay schema; no assessed parcel findings"
        }
      >
        <defs>
          <pattern
            id={`grid-${mode}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(246, 245, 241, 0.08)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Base dark survey plate */}
        <rect width="640" height="380" fill="#141615" />
        <rect width="640" height="380" fill={`url(#grid-${mode})`} />

        {/* Graticule ticks around border */}
        <g stroke="rgba(246, 245, 241, 0.28)" strokeWidth="1">
          <line x1="80" y1="0" x2="80" y2="8" />
          <line x1="200" y1="0" x2="200" y2="8" />
          <line x1="320" y1="0" x2="320" y2="8" />
          <line x1="440" y1="0" x2="440" y2="8" />
          <line x1="560" y1="0" x2="560" y2="8" />
          <line x1="0" y1="95" x2="8" y2="95" />
          <line x1="0" y1="190" x2="8" y2="190" />
          <line x1="0" y1="285" x2="8" y2="285" />
        </g>

        {mode === "terrain" ? (
          <g>
            {/* Elevation contour bands */}
            <path
              d="M -20 310 Q 120 260, 210 210 T 420 150 T 660 80"
              fill="none"
              stroke="rgba(194, 109, 45, 0.35)"
              strokeWidth="1.25"
            />
            <path
              d="M -20 275 Q 110 225, 225 180 T 435 120 T 660 45"
              fill="none"
              stroke="rgba(194, 109, 45, 0.5)"
              strokeWidth="1.25"
            />
            <path
              d="M -20 240 Q 130 190, 250 150 T 465 95 T 660 15"
              fill="none"
              stroke="rgba(194, 109, 45, 0.72)"
              strokeWidth="1.5"
            />
            <path
              d="M 40 380 Q 180 310, 290 250 T 520 185 T 660 135"
              fill="none"
              stroke="rgba(246, 245, 241, 0.22)"
              strokeWidth="1"
            />
            <path
              d="M 130 380 Q 250 325, 360 275 T 575 215 T 660 185"
              fill="none"
              stroke="rgba(246, 245, 241, 0.16)"
              strokeWidth="1"
            />

            {/* Floodplain buffer polygon */}
            <path
              d="M 0 180 C 120 195, 195 255, 305 245 C 415 235, 495 160, 640 175 L 640 235 C 500 220, 420 295, 305 305 C 190 315, 115 250, 0 240 Z"
              fill="rgba(45, 90, 123, 0.28)"
              stroke="rgba(45, 90, 123, 0.75)"
              strokeWidth="1"
              strokeDasharray="4 3"
            />

            {/* Primary hydrographic thalweg */}
            <path
              d="M 0 210 C 120 222, 195 282, 305 274 C 418 265, 498 190, 640 205"
              fill="none"
              stroke="#5c9bc7"
              strokeWidth="2.2"
            />

            {/* Candidate parcel outline */}
            <polygon
              points="230,115 395,95 425,215 260,235"
              fill="rgba(246, 245, 241, 0.04)"
              stroke="#F6F5F1"
              strokeWidth="1.5"
            />
            <circle cx="315" cy="175" r="4" fill="#B84A2D" />
            <text
              x="325"
              y="179"
              fill="#F6F5F1"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              SITE POLYGON · SCHEMATIC
            </text>
          </g>
        ) : null}

        {mode === "ndvi" ? (
          <g>
            {/* Raster NDVI field grid inside study boundary */}
            {[
              { x: 140, y: 70, c: "#2f6b4f", o: 0.85 },
              { x: 190, y: 70, c: "#2f6b4f", o: 0.75 },
              { x: 240, y: 70, c: "#3f8463", o: 0.78 },
              { x: 290, y: 70, c: "#2f6b4f", o: 0.82 },
              { x: 340, y: 70, c: "#c26d2d", o: 0.65 },
              { x: 390, y: 70, c: "#b84a2d", o: 0.7 },
              { x: 440, y: 70, c: "#3f8463", o: 0.72 },
              { x: 140, y: 120, c: "#2f6b4f", o: 0.9 },
              { x: 190, y: 120, c: "#3f8463", o: 0.82 },
              { x: 240, y: 120, c: "#2f6b4f", o: 0.88 },
              { x: 290, y: 120, c: "#c26d2d", o: 0.68 },
              { x: 340, y: 120, c: "#b84a2d", o: 0.82 },
              { x: 390, y: 120, c: "#b84a2d", o: 0.76 },
              { x: 440, y: 120, c: "#2f6b4f", o: 0.74 },
              { x: 140, y: 170, c: "#3f8463", o: 0.78 },
              { x: 190, y: 170, c: "#2f6b4f", o: 0.86 },
              { x: 240, y: 170, c: "#2f6b4f", o: 0.9 },
              { x: 290, y: 170, c: "#3f8463", o: 0.74 },
              { x: 340, y: 170, c: "#c26d2d", o: 0.62 },
              { x: 390, y: 170, c: "#2f6b4f", o: 0.8 },
              { x: 440, y: 170, c: "#2f6b4f", o: 0.84 },
              { x: 140, y: 220, c: "#2f6b4f", o: 0.82 },
              { x: 190, y: 220, c: "#2f6b4f", o: 0.85 },
              { x: 240, y: 220, c: "#3f8463", o: 0.76 },
              { x: 290, y: 220, c: "#2f6b4f", o: 0.82 },
              { x: 340, y: 220, c: "#2f6b4f", o: 0.84 },
              { x: 390, y: 220, c: "#3f8463", o: 0.78 },
              { x: 440, y: 220, c: "#2f6b4f", o: 0.8 },
            ].map((cell, i) => (
              <rect
                key={i}
                x={cell.x}
                y={cell.y}
                width="48"
                height="48"
                fill={cell.c}
                fillOpacity={cell.o}
                stroke="#141615"
                strokeWidth="1"
              />
            ))}

            {/* Agricultural block boundaries */}
            <polygon
              points="140,70 338,70 338,268 140,268"
              fill="none"
              stroke="#F6F5F1"
              strokeWidth="1.5"
            />
            <polygon
              points="342,70 488,70 488,268 342,268"
              fill="none"
              stroke="#F6F5F1"
              strokeWidth="1.5"
            />
            <rect
              x="290"
              y="70"
              width="148"
              height="98"
              fill="none"
              stroke="#F6F5F1"
              strokeWidth="1.25"
              strokeDasharray="4 3"
            />
            <text
              x="348"
              y="60"
              fill="#F6F5F1"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              CLASS LABELS · ILLUSTRATIVE
            </text>
          </g>
        ) : null}

        {mode === "parcel" ? (
          <g>
            {/* Infrastructure corridor */}
            <path
              d="M 0 290 L 640 165"
              fill="none"
              stroke="rgba(246, 245, 241, 0.35)"
              strokeWidth="6"
            />
            <path
              d="M 0 290 L 640 165"
              fill="none"
              stroke="#141615"
              strokeWidth="1.5"
              strokeDasharray="8 6"
            />

            {/* Drainage buffer */}
            <path
              d="M 85 0 C 125 110, 145 215, 215 380"
              fill="none"
              stroke="rgba(45, 90, 123, 0.55)"
              strokeWidth="22"
            />
            <path
              d="M 85 0 C 125 110, 145 215, 215 380"
              fill="none"
              stroke="#5c9bc7"
              strokeWidth="1.75"
            />

            {/* Cadastral parcel polygons */}
            <polygon
              points="165,75 295,60 315,175 185,195"
              fill="rgba(184, 74, 45, 0.22)"
              stroke="#B84A2D"
              strokeWidth="1.5"
            />
            <polygon
              points="305,58 445,45 462,155 322,172"
              fill="rgba(47, 107, 79, 0.22)"
              stroke="#5ca683"
              strokeWidth="1.5"
            />
            <polygon
              points="190,205 320,185 338,240 212,265"
              fill="rgba(246, 245, 241, 0.08)"
              stroke="#F6F5F1"
              strokeWidth="1.25"
            />
            <polygon
              points="330,182 470,162 485,205 348,235"
              fill="rgba(47, 107, 79, 0.18)"
              stroke="#5ca683"
              strokeWidth="1.25"
            />

            {/* Parcel ID tags */}
            <text
              x="192"
              y="128"
              fill="#F6F5F1"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              PARCEL A · BUFFER CHECK
            </text>
            <text
              x="332"
              y="112"
              fill="#F6F5F1"
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              PARCEL B · BUFFER CHECK
            </text>
          </g>
        ) : null}

        {/* Scale bar & north indicator */}
        <g transform="translate(24, 342)">
          <line x1="0" y1="10" x2="96" y2="10" stroke="#F6F5F1" strokeWidth="1.5" />
          <line x1="0" y1="5" x2="0" y2="15" stroke="#F6F5F1" strokeWidth="1.5" />
          <line x1="48" y1="6" x2="48" y2="14" stroke="#F6F5F1" strokeWidth="1" />
          <line x1="96" y1="5" x2="96" y2="15" stroke="#F6F5F1" strokeWidth="1.5" />
          <text
            x="106"
            y="14"
            fill="rgba(246, 245, 241, 0.72)"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            SCHEMATIC · NO MAP SCALE
          </text>
        </g>

        <g transform="translate(592, 30)">
          <circle
            cx="14"
            cy="14"
            r="13"
            fill="none"
            stroke="rgba(246, 245, 241, 0.3)"
            strokeWidth="1"
          />
          <path d="M14 5 L18 19 L14 16 L10 19 Z" fill="#F6F5F1" />
        </g>
      </svg>
    </div>
  );
}
