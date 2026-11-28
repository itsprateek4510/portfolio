"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { CSSProperties } from "react";

/** Deterministic generator — the starfield must match on server and client. */
function makeRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

const random = makeRandom(20261128);

function twinkle(o: number, delay: number, duration: number) {
  return {
    "--o": o,
    "--d": `${duration}s`,
    "--delay": `${delay}s`,
  } as CSSProperties;
}

/** Tiny distant stars — the bulk of the field, kept very faint. */
const deepStars = Array.from({ length: 340 }, (_, i) => {
  const x = random() * 1440;
  const inBand = random() > 0.4;
  const bandY = 900 - x * 0.55 + (random() - random()) * 180;
  return {
    id: `d${i}`,
    x,
    y: inBand ? Math.max(0, Math.min(900, bandY)) : random() * 900,
    r: 0.3 + random() * 0.35,
    o: 0.24 + random() * 0.3,
  };
});

/** Slightly nearer stars — still small, with just a trace of colour. */
const midStars = Array.from({ length: 120 }, (_, i) => {
  const t = random();
  return {
    id: `m${i}`,
    x: random() * 1440,
    y: random() * 900,
    r: 0.55 + random() * 0.45,
    o: 0.4 + random() * 0.3,
    color: t > 0.9 ? "#fde68a" : t > 0.72 ? "#bfdbfe" : "#ffffff",
    delay: random() * 10,
    duration: 5 + random() * 6,
  };
});

/** A handful of brighter stars — no spikes, just a soft point of light. */
const brightStars = Array.from({ length: 12 }, (_, i) => {
  const t = random();
  const variant: "white" | "cool" | "warm" =
    t > 0.85 ? "warm" : t > 0.6 ? "cool" : "white";
  return {
    id: `b${i}`,
    x: 60 + random() * 1320,
    y: 60 + random() * 780,
    o: 0.55 + random() * 0.25,
    variant,
    delay: random() * 9,
    duration: 6 + random() * 5,
  };
});

const glows = {
  white: "url(#glow-white)",
  cool: "url(#glow-cool)",
  warm: "url(#glow-warm)",
} as const;

const cores = {
  white: "#ffffff",
  cool: "#eff6ff",
  warm: "#fff7df",
} as const;

const constellations = [
  [[120, 140], [210, 95], [300, 160], [365, 235], [275, 270]],
  [[980, 110], [1060, 170], [1150, 120], [1230, 200]],
  [[650, 400], [725, 350], [815, 410], [875, 500], [770, 545]],
  [[170, 640], [255, 590], [330, 660], [410, 620]],
  [[1060, 650], [1155, 605], [1240, 690], [1330, 630]],
];

export default function GalaxyBackground() {
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, {
    stiffness: 45,
    damping: 28,
    mass: 0.7,
  });

  // Very shallow parallax — enough to feel like travel, never a distraction.
  const deepScale = useTransform(smoothY, [0, 7000], [1, 1.06]);
  const midScale = useTransform(smoothY, [0, 7000], [1, 1.14]);
  const brightScale = useTransform(smoothY, [0, 7000], [1, 1.24]);
  const deepY = useTransform(smoothY, [0, 7000], [0, -12]);
  const midY = useTransform(smoothY, [0, 7000], [0, -28]);
  const brightY = useTransform(smoothY, [0, 7000], [0, -45]);
  const rotate = useTransform(smoothY, [0, 7000], [0, 1.2]);
  const constellationOpacity = useTransform(
    smoothY,
    [0, 3500, 7000],
    [1, 0.7, 0.45],
  );

  return (
    <div
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-black" />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="glow-white">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#e2e8f0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glow-cool">
            <stop offset="0%" stopColor="#eff6ff" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#bfdbfe" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glow-warm">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#fde68a" stopOpacity="0.13" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Constellation lines stay whisper-quiet */}
        <motion.g
          className="warp-layer"
          style={{ opacity: constellationOpacity, scale: deepScale }}
        >
          {constellations.map((points, groupIndex) => (
            <g key={`c${groupIndex}`}>
              <polyline
                points={points.map(([x, y]) => `${x},${y}`).join(" ")}
                fill="none"
                stroke="rgba(148,197,255,0.075)"
                strokeWidth="0.6"
              />
              {points.map(([x, y], pointIndex) => (
                <g key={pointIndex}>
                  <circle cx={x} cy={y} r="2.6" fill="url(#glow-cool)" opacity="0.5" />
                  <circle cx={x} cy={y} r="0.9" fill="#dbeafe" opacity="0.7" />
                </g>
              ))}
            </g>
          ))}
        </motion.g>

        <motion.g className="warp-layer" style={{ scale: deepScale, y: deepY }}>
          {deepStars.map((star) => (
            <circle
              key={star.id}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill="#dbeafe"
              opacity={star.o}
            />
          ))}
        </motion.g>

        <motion.g className="warp-layer" style={{ scale: midScale, y: midY }}>
          {midStars.map((star) => (
            <g
              key={star.id}
              className="star"
              style={twinkle(star.o, star.delay, star.duration)}
            >
              <circle
                cx={star.x}
                cy={star.y}
                r={star.r * 2.6}
                fill={star.color}
                opacity="0.16"
              />
              <circle cx={star.x} cy={star.y} r={star.r} fill={star.color} />
            </g>
          ))}
        </motion.g>

        <motion.g
          className="warp-layer"
          style={{ scale: brightScale, y: brightY, rotate }}
        >
          {brightStars.map((star) => (
            <g
              key={star.id}
              className="star"
              style={twinkle(star.o, star.delay, star.duration)}
            >
              <circle cx={star.x} cy={star.y} r="8" fill={glows[star.variant]} opacity="0.75" />
              <circle cx={star.x} cy={star.y} r="1.4" fill={cores[star.variant]} />
            </g>
          ))}
        </motion.g>
      </svg>

      {/* Fade edges so the field never competes with the content */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
    </div>
  );
}
