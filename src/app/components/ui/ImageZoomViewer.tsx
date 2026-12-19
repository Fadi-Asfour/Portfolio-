"use client";

import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaSearchMinus,
  FaSearchPlus,
  FaUndo,
} from "react-icons/fa";

interface ImageZoomViewerProps {
  src: string;
  title: string;
  backHref: string;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;

function clampScale(value: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(value.toFixed(2))));
}

export default function ImageZoomViewer({
  src,
  title,
  backHref,
}: ImageZoomViewerProps) {
  const router = useRouter();
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
const activePointersRef = useRef(
  new Map<number, { x: number; y: number }>(),
);
  const dragStartRef = useRef({ x: 0, y: 0, posX: 0, posY: 0 });
  const pinchStartRef = useRef<{ distance: number; scale: number } | null>(
    null,
  );

  const resetZoom = useCallback(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, []);

  const updateScale = useCallback((next: number) => {
    const clamped = clampScale(next);
    setScale(clamped);
    if (clamped <= 1) {
      setPosition({ x: 0, y: 0 });
    }
  }, []);

  const handleBack = useCallback(() => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(backHref);
    }
  }, [router, backHref]);

  // Keyboard shortcuts: +, -, 0, Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleBack();
      if (e.key === "+" || e.key === "=") updateScale(scale + 0.5);
      if (e.key === "-" || e.key === "_") updateScale(scale - 0.5);
      if (e.key === "0") resetZoom();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scale, handleBack, updateScale, resetZoom]);

  // Mouse-wheel zoom on stage
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setScale((prev) => {
        const next = clampScale(prev + delta);
        if (next <= 1) setPosition({ x: 0, y: 0 });
        return next;
      });
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const getPointerDistance = () => {
    const pts = Array.from(activePointersRef.current.values());
    if (pts.length < 2) return 0;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 2) {
      setIsDragging(false);
      pinchStartRef.current = {
        distance: getPointerDistance(),
        scale,
      };
      return;
    }

    if (scale > 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        posX: position.x,
        posY: position.y,
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activePointersRef.current.has(e.pointerId)) return;
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two-finger pinch zoom
    if (activePointersRef.current.size === 2 && pinchStartRef.current) {
      const currentDist = getPointerDistance();
      if (pinchStartRef.current.distance > 0) {
        const ratio = currentDist / pinchStartRef.current.distance;
        updateScale(pinchStartRef.current.scale * ratio);
      }
      return;
    }

    // Single-pointer pan when zoomed in
    if (isDragging && scale > 1) {
      setPosition({
        x: dragStartRef.current.posX + (e.clientX - dragStartRef.current.x),
        y: dragStartRef.current.posY + (e.clientY - dragStartRef.current.y),
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (activePointersRef.current.size === 0) {
      setIsDragging(false);
    }
  };

  const handleDoubleClick = () => {
    if (scale > 1) {
      resetZoom();
    } else {
      updateScale(2.25);
    }
  };

  return (
    <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pt-24 pb-8 sm:px-6 lg:px-8">
      {/* Top Toolbar */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/65 px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        />

        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-primary/50 hover:bg-primary/15 hover:text-white"
          >
            <FaArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>

          <h1 className="truncate text-sm font-semibold text-white sm:text-base">
            {title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-slate-300">
            {Math.round(scale * 100)}%
          </span>

          <button
            type="button"
            onClick={() => updateScale(scale - 0.5)}
            disabled={scale <= MIN_SCALE}
            aria-label="Zoom out"
            title="Zoom out (-)"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-slate-200 transition-colors hover:border-primary/50 hover:bg-primary/15 hover:text-white disabled:pointer-events-none disabled:opacity-40"
          >
            <FaSearchMinus className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => updateScale(scale + 0.5)}
            disabled={scale >= MAX_SCALE}
            aria-label="Zoom in"
            title="Zoom in (+)"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-slate-200 transition-colors hover:border-primary/50 hover:bg-primary/15 hover:text-white disabled:pointer-events-none disabled:opacity-40"
          >
            <FaSearchPlus className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={resetZoom}
            disabled={scale === 1 && position.x === 0 && position.y === 0}
            aria-label="Reset zoom"
            title="Reset zoom (0)"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-slate-200 transition-colors hover:border-primary/50 hover:bg-primary/15 hover:text-white disabled:pointer-events-none disabled:opacity-40"
          >
            <FaUndo className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {/* <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open raw image in new tab"
            title="Open original image"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-slate-200 transition-colors hover:border-primary/50 hover:bg-primary/15 hover:text-white"
          >
            <FaExternalLinkAlt className="h-3.5 w-3.5" aria-hidden="true" />
          </a> */}
        </div>
      </div>

      {/* Zoomable Image Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
        className="relative mt-4 flex min-h-[68vh] flex-1 touch-none items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.4)] backdrop-blur-md select-none sm:p-8"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={title}
          draggable={false}
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})`,
            transition: isDragging
              ? "none"
              : "transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
          className="max-h-[72vh] max-w-full rounded-xl object-contain"
        />
      </div>

      {/* Controls Hint */}
      <p className="mt-3 text-center font-mono text-xs text-slate-400">
        Scroll, pinch, or double-click to zoom &bull; Drag to pan &bull; Esc to
        go back
      </p>
    </section>
  );
}