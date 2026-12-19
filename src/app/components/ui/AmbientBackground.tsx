"use client";

import type { CSSProperties } from "react";

const particles = [
  [8, 18, 3, 19, 0],
  [15, 72, 2, 25, 2],
  [23, 38, 2, 29, 5],
  [31, 82, 3, 22, 1],
  [39, 21, 2, 26, 7],
  [47, 62, 2, 20, 4],
  [54, 14, 3, 31, 9],
  [61, 78, 2, 24, 3],
  [68, 32, 2, 28, 6],
  [73, 58, 3, 23, 1],
  [82, 12, 2, 32, 8],
  [89, 68, 2, 21, 4],
  [94, 27, 3, 26, 6],
];

export default function AmbientBackground() {
  return (
    <div className="ambient-background" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-glow ambient-glow-primary" />
      <div className="ambient-glow ambient-glow-secondary" />
      <div className="ambient-orb ambient-orb-one" />
      <div className="ambient-orb ambient-orb-two" />
      {particles.map(([left, top, size, duration, delay], index) => (
        <span
          key={index}
          className="ambient-particle"
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              width: `${size}px`,
              height: `${size}px`,
              "--particle-duration": `${duration}s`,
              "--particle-delay": `-${delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
