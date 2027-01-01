"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

const TEXT_INPUT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, [contenteditable="true"]';

const INTERACTIVE_SELECTOR =
  'a, button, select, summary, [role="button"], .cursor-pointer, input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="button"]';

function subscribeFinePointer(callback: () => void) {
  const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

export default function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  );
  const prefersReducedMotion = useReducedMotion();

  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isText, setIsText] = useState(false);

  const hasEnteredRef = useRef(false);
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);
  const textRef = useRef(false);
  const lastTargetRef = useRef<Element | null>(null);

  // Instant pointer coordinates for the center 4-point star
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Fluid trailing ring
  const ringX = useSpring(mouseX, { stiffness: 280, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 26, mass: 0.45 });

  // Soft ambient glow trailing slightly further behind
  const glowX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.7 });
  const glowY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.7 });

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);

      // Snap springs on first entry so the cursor never streaks in from (-100, -100)
      if (!hasEnteredRef.current || prefersReducedMotion) {
        hasEnteredRef.current = true;
        ringX.jump(clientX);
        ringY.jump(clientY);
        glowX.jump(clientX);
        glowY.jump(clientY);
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      // Only query DOM ancestors when moving onto a different element
      const target = e.target instanceof Element ? e.target : null;
      if (target !== lastTargetRef.current) {
        lastTargetRef.current = target;

        const nextIsText = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
        const nextIsHovering =
          !nextIsText && Boolean(target?.closest(INTERACTIVE_SELECTOR));

        if (nextIsText !== textRef.current) {
          textRef.current = nextIsText;
          setIsText(nextIsText);
        }
        if (nextIsHovering !== hoveringRef.current) {
          hoveringRef.current = nextIsHovering;
          setIsHovering(nextIsHovering);
        }
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    const handleHide = () => {
      hasEnteredRef.current = false;
      lastTargetRef.current = null;
      setIsPressed(false);
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("blur", handleHide);
    document.addEventListener("mouseleave", handleHide);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("blur", handleHide);
      document.removeEventListener("mouseleave", handleHide);
    };
  }, [enabled, prefersReducedMotion, mouseX, mouseY, ringX, ringY, glowX, glowY]);

  if (!enabled) return null;

  const isShown = visible && !isText;

  const ringScale = !isShown
    ? 0.6
    : isPressed
      ? isHovering
        ? 1.2
        : 0.85
      : isHovering
        ? 1.45
        : 1;

  const starScale = !isShown
    ? 0
    : isPressed
      ? 0.82
      : isHovering
        ? 1.22
        : 1;

  const starRotate = prefersReducedMotion ? 0 : isHovering ? 45 : 0;

  return (
    <>
      {/* Soft trailing ambient glow */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: glowX, y: glowY }}
          animate={{
            opacity: isShown ? (isHovering ? 0.9 : 0.5) : 0,
            scale: isHovering ? 1.25 : 1,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="pointer-events-none fixed top-0 left-0 z-[9997] -mt-14 -ml-14 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(0,122,255,0.22)_0%,rgba(56,189,248,0.08)_45%,transparent_72%)] blur-md will-change-transform"
        />
      )}

      {/* Fluid outer circular ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: isShown ? 1 : 0,
          scale: ringScale,
          borderColor: isHovering
            ? "rgba(56, 189, 248, 0.9)"
            : "rgba(255, 255, 255, 0.65)",
          backgroundColor: isHovering
            ? "rgba(0, 122, 255, 0.12)"
            : "rgba(255, 255, 255, 0.02)",
          boxShadow: isHovering
            ? "0 0 24px rgba(0, 122, 255, 0.45), inset 0 0 12px rgba(56, 189, 248, 0.18)"
            : "0 0 14px rgba(0, 122, 255, 0.2)",
        }}
        transition={{
          type: "spring",
          stiffness: 360,
          damping: 28,
          opacity: { duration: 0.15 },
          borderColor: { duration: 0.18 },
          backgroundColor: { duration: 0.18 },
          boxShadow: { duration: 0.18 },
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] -mt-5 -ml-5 h-10 w-10 rounded-full border-[1.5px] will-change-transform"
      />

{/* Precision center 4-pointed star */}
      <motion.div
        aria-hidden="true"
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: isShown ? 1 : 0,
          scale: starScale,
          rotate: starRotate,
          color: isHovering
            ? "rgba(248, 250, 252, 1)"
            : "rgba(56, 189, 248, 1)",
          filter: isHovering
            ? "drop-shadow(0 0 10px rgba(248, 250, 252, 0.95))"
            : "drop-shadow(0 0 8px rgba(56, 189, 248, 0.9))",
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 26,
          opacity: { duration: 0.12 },
          color: { duration: 0.18 },
          filter: { duration: 0.18 },
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] -mt-2 -ml-2 flex h-4 w-4 items-center justify-center will-change-transform"
      >
        <svg viewBox="0 0 24 24" className="h-full w-full fill-current">
          <path d="M12 1C12.5 8.5 15.5 11.5 23 12C15.5 12.5 12.5 15.5 12 23C11.5 15.5 8.5 12.5 1 12C8.5 11.5 11.5 8.5 12 1Z" />
        </svg>
      </motion.div>
    </>
  );
}