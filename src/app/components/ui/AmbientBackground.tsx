"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Only load the WebGL fluid bundle on capable desktop devices
const LiquidEther = dynamic(() => import("./LiquidEther"), {
  ssr: false,
  loading: () => null,
});

const LIQUID_COLORS = ["#6b7280", "#007aff", "#1f2937"];

type NavigatorWithMemory = Navigator & {
  deviceMemory?: number;
};

function checkCanRunWebGL(): boolean {
  if (typeof window === "undefined") return false;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  const isDesktop =
    window.innerWidth >= 768 &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!isDesktop) return false;

  const nav = navigator as NavigatorWithMemory;
  if (nav.hardwareConcurrency && nav.hardwareConcurrency <= 4) return false;
  if (nav.deviceMemory && nav.deviceMemory <= 4) return false;

  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function AmbientBackground() {
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    if (!checkCanRunWebGL()) return;

    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setEnableWebGL(true), {
        timeout: 600,
      });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = setTimeout(() => setEnableWebGL(true), 250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-slate-950"
    >
      {/* Layer 0: Lightweight CSS ambient glow + dot grid (instant LCP & low-hardware fallback) */}
      <div className="absolute top-1/4 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[110px] sm:h-[36rem] sm:w-[36rem]" />
      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-blue-900/20 blur-[100px]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_45%,#000_55%,transparent_100%)]" />

      {/* Layer 1: Hardware-gated WebGL fluid canvas */}
      {enableWebGL && (
        <div className="pointer-events-none absolute inset-0">
          <LiquidEther
            colors={LIQUID_COLORS}
            mouseForce={12}
            cursorSize={75}
            isViscous={false}
            viscous={20}
            iterationsViscous={6}
            iterationsPoisson={6}
            resolution={0.15}
            isBounce={false}
            autoDemo={true}
            autoSpeed={0.1}
            autoIntensity={1.8}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}

          />
        </div>
      )}
    </div>
  );
}