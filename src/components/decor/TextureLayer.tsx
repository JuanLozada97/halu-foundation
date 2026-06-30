import { useId } from "react";
import { cn } from "@/lib/utils";

export type TextureVariant =
  | "paper"
  | "dots"
  | "spiral"
  | "diagonal-circle"
  | "organic-shape"
  | "section-divider";

export type TexturePosition =
  | "top-left"
  | "top-right"
  | "top-center"
  | "bottom-left"
  | "bottom-right"
  | "bottom-center"
  | "center-left"
  | "center-right"
  | "center"
  | "full";

export type TextureColor = "primary" | "secondary" | "muted" | "neutral";
export type TextureSize = "sm" | "md" | "lg" | "xl";

interface TextureLayerProps {
  variant: TextureVariant;
  position?: TexturePosition;
  color?: TextureColor;
  opacity?: number;
  size?: TextureSize;
  className?: string;
  /** Only for section-divider: which edge of the parent it sits on */
  edge?: "top" | "bottom";
}

const COLOR_MAP: Record<TextureColor, string> = {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--secondary))",
  muted: "hsl(var(--halu-gray-light))",
  neutral: "hsl(var(--halu-blue-light))",
};

const SIZE_PX: Record<TextureSize, number> = {
  sm: 180,
  md: 320,
  lg: 480,
  xl: 720,
};

/** Returns absolute positioning + translate so the visual sits partially in/out of the edge */
function positionStyle(position: TexturePosition, size: number): React.CSSProperties {
  if (position === "full") {
    return { inset: 0, width: "100%", height: "100%" };
  }
  const half = `-${Math.round(size * 0.4)}px`;
  const map: Record<Exclude<TexturePosition, "full">, React.CSSProperties> = {
    "top-left": { top: half, left: half },
    "top-right": { top: half, right: half },
    "top-center": { top: half, left: "50%", transform: "translateX(-50%)" },
    "bottom-left": { bottom: half, left: half },
    "bottom-right": { bottom: half, right: half },
    "bottom-center": { bottom: half, left: "50%", transform: "translateX(-50%)" },
    "center-left": { top: "50%", left: half, transform: "translateY(-50%)" },
    "center-right": { top: "50%", right: half, transform: "translateY(-50%)" },
    center: { top: "50%", left: "50%", transform: "translate(-50%, -50%)" },
  };
  return map[position];
}

/** Default opacity per variant (kept gentle — never above 0.18). */
const DEFAULT_OPACITY: Record<TextureVariant, number> = {
  paper: 0.06,
  dots: 0.14,
  spiral: 0.1,
  "diagonal-circle": 0.12,
  "organic-shape": 0.12,
  "section-divider": 0.08,
};

const TextureLayer = ({
  variant,
  position = "top-right",
  color = "primary",
  opacity,
  size = "md",
  className,
  edge = "bottom",
}: TextureLayerProps) => {
  const uid = useId().replace(/[:]/g, "");
  const px = SIZE_PX[size];
  const fill = COLOR_MAP[color];
  const o = opacity ?? DEFAULT_OPACITY[variant];

  // section-divider uses its own positioning (spans full width on top/bottom edge)
  if (variant === "section-divider") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-0 right-0 -z-0 w-full overflow-hidden",
          edge === "top" ? "-top-px" : "-bottom-px",
          className,
        )}
        style={{ height: 60, opacity: o }}
      >
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-full"
          style={edge === "top" ? { transform: "scaleY(-1)" } : undefined}
        >
          <path
            d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z"
            fill={fill}
          />
        </svg>
      </div>
    );
  }

  const wrapperStyle: React.CSSProperties = {
    ...positionStyle(position, px),
    opacity: o,
    color: fill,
    width: position === "full" ? "100%" : px,
    height: position === "full" ? "100%" : px,
  };

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-0", className)}
      style={wrapperStyle}
    >
      {variant === "paper" && <PaperNoise id={uid} fill={fill} />}
      {variant === "dots" && <DotsHalftone fill={fill} size={size} />}
      {variant === "spiral" && <SpiralRings fill={fill} />}
      {variant === "diagonal-circle" && <DiagonalCircle id={uid} fill={fill} />}
      {variant === "organic-shape" && <OrganicBlob fill={fill} />}
    </div>
  );
};

/* -------------------- Pattern primitives -------------------- */

const PaperNoise = ({ id, fill }: { id: string; fill: string }) => (
  <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <filter id={`paper-${id}`}>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0"
      />
    </filter>
    <rect width="100%" height="100%" filter={`url(#paper-${id})`} />
    <rect width="100%" height="100%" fill={fill} fillOpacity="0.04" />
  </svg>
);

const DotsHalftone = ({ fill, size }: { fill: string; size: TextureSize }) => {
  const step = size === "sm" ? 10 : size === "lg" ? 18 : size === "xl" ? 22 : 14;
  const r = size === "sm" ? 1.2 : size === "lg" ? 2 : size === "xl" ? 2.4 : 1.6;
  return (
    <div
      className="w-full h-full rounded-full"
      style={{
        backgroundImage: `radial-gradient(${fill} ${r}px, transparent ${r + 0.4}px)`,
        backgroundSize: `${step}px ${step}px`,
        WebkitMaskImage:
          "radial-gradient(circle at center, black 55%, transparent 72%)",
        maskImage:
          "radial-gradient(circle at center, black 55%, transparent 72%)",
      }}
    />
  );
};

const SpiralRings = ({ fill }: { fill: string }) => (
  <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    {[88, 72, 56, 40, 24].map((r, i) => (
      <circle
        key={r}
        cx="100"
        cy="100"
        r={r}
        fill="none"
        stroke={fill}
        strokeWidth={i === 0 ? 1.2 : 0.8}
        strokeDasharray={i % 2 === 0 ? "0" : "2 4"}
      />
    ))}
    <circle cx="100" cy="100" r="8" fill={fill} />
  </svg>
);

const DiagonalCircle = ({ id, fill }: { id: string; fill: string }) => (
  <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern
        id={`diag-${id}`}
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line x1="0" y1="0" x2="0" y2="8" stroke={fill} strokeWidth="1.2" />
      </pattern>
    </defs>
    <circle cx="100" cy="100" r="96" fill={`url(#diag-${id})`} />
    <circle cx="100" cy="100" r="96" fill="none" stroke={fill} strokeOpacity="0.35" strokeWidth="1" />
  </svg>
);

const OrganicBlob = ({ fill }: { fill: string }) => (
  <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <path
      fill={fill}
      d="M44.5,-58.6C56.7,-49.7,64.5,-34.6,68.2,-18.7C71.9,-2.8,71.4,13.9,64.2,27.4C57,40.9,43,51.1,28,57.7C13,64.2,-3,67,-18.8,63.6C-34.6,60.2,-50.2,50.6,-59.2,36.7C-68.2,22.7,-70.6,4.5,-66.6,-11.4C-62.6,-27.3,-52.3,-40.9,-39.6,-50.1C-26.9,-59.3,-11.8,-64.1,2.7,-67.5C17.2,-70.8,32.3,-67.5,44.5,-58.6Z"
      transform="translate(100 100)"
    />
  </svg>
);

export default TextureLayer;
