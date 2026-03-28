"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type FocusRailItem = {
  id: string | number;
  title: string;
  description?: string;
  imageSrc: string;
  href?: string;
  meta?: string;
};

interface FocusRailProps {
  items: FocusRailItem[];
  initialIndex?: number;
  loop?: boolean;
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

function wrapIndex(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

export function FocusRail({
  items,
  initialIndex = 0,
  loop = true,
  autoPlay = false,
  interval = 4000,
  className,
}: FocusRailProps) {
  const [active, setActive] = React.useState(initialIndex);
  const [isHovering, setIsHovering] = React.useState(false);
  const lastWheelTime = React.useRef<number>(0);

  const count = items.length;
  const activeIndex = wrapIndex(0, count, active);
  const activeItem = items[activeIndex];

  const handlePrev = React.useCallback(() => {
    if (!loop && active === 0) return;
    setActive((p) => p - 1);
  }, [loop, active]);

  const handleNext = React.useCallback(() => {
    if (!loop && active === count - 1) return;
    setActive((p) => p + 1);
  }, [loop, active, count]);

  const onWheel = React.useCallback(
    (e: React.WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime.current < 400) return;
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = isHorizontal ? e.deltaX : e.deltaY;
      if (Math.abs(delta) > 20) {
        if (delta > 0) handleNext();
        else handlePrev();
        lastWheelTime.current = now;
      }
    },
    [handleNext, handlePrev]
  );

  React.useEffect(() => {
    if (!autoPlay || isHovering) return;
    const timer = setInterval(() => handleNext(), interval);
    return () => clearInterval(timer);
  }, [autoPlay, isHovering, handleNext, interval]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") handlePrev();
    if (e.key === "ArrowRight") handleNext();
  };

  const visibleOffsets = [-2, -1, 0, 1, 2];

  return (
    <div
      className={cn(
        "group relative flex h-[600px] w-full flex-col overflow-hidden bg-neutral-950 text-white outline-none select-none",
        className
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onWheel={onWheel}
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`bg-${activeItem.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img src={activeItem.imageSrc} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(60px) saturate(2)" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Stage */}
      <div className="relative z-10 flex flex-1 flex-col justify-center px-4 md:px-8">
        {/* 3D Card Rail — pure CSS transforms */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 1152,
            height: 360,
            margin: "0 auto",
            perspective: 1200,
          }}
        >
          {visibleOffsets.map((offset) => {
            const absIndex = active + offset;
            const index = wrapIndex(0, count, absIndex);
            const item = items[index];
            if (!loop && (absIndex < 0 || absIndex >= count)) return null;

            const isCenter = offset === 0;
            const dist = Math.abs(offset);
            const xPx = offset * 280;
            const zPx = -dist * 150;
            const rotY = offset * -15;
            const sc = isCenter ? 1 : 0.82;
            const op = isCenter ? 1 : Math.max(0.15, 1 - dist * 0.4);
            const bl = isCenter ? 0 : dist * 4;

            return (
              <div
                key={absIndex}
                onClick={() => { if (offset !== 0) setActive((p) => p + offset); }}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 0,
                  width: 260,
                  height: "100%",
                  marginLeft: -130,
                  borderRadius: 16,
                  overflow: "hidden",
                  cursor: isCenter ? "grab" : "pointer",
                  zIndex: isCenter ? 20 : 10 - dist,
                  transform: `translateX(${xPx}px) translateZ(${zPx}px) rotateY(${rotY}deg) scale(${sc})`,
                  opacity: op,
                  filter: bl > 0 ? `blur(${bl}px) brightness(0.5)` : "none",
                  transition: "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.5s ease, filter 0.5s ease",
                  transformStyle: "preserve-3d",
                  boxShadow: isCenter ? "0 25px 50px rgba(0,0,0,0.5), 0 0 30px rgba(255,255,255,0.05)" : "0 10px 30px rgba(0,0,0,0.3)",
                  borderTop: "1px solid rgba(255,255,255,0.15)",
                  background: "#171717",
                }}
              >
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none", display: "block" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(255,255,255,0.08), transparent)", pointerEvents: "none" }} />
              </div>
            );
          })}
        </div>

        {/* Info & Controls */}
        <div className="mx-auto mt-10 flex w-full max-w-4xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left" style={{ minHeight: 100 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                style={{ display: "flex", flexDirection: "column", gap: 6 }}
              >
                {activeItem.meta && (
                  <span style={{ fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.1em", color: "#34d399" }}>{activeItem.meta}</span>
                )}
                <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>{activeItem.title}</h2>
                {activeItem.description && (
                  <p style={{ maxWidth: 400, color: "rgba(255,255,255,0.4)", fontSize: 15, lineHeight: 1.6 }}>{activeItem.description}</p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 4, borderRadius: 50,
              background: "rgba(23,23,23,0.8)", padding: 4,
              border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(12px)",
            }}>
              <button onClick={handlePrev} style={{ borderRadius: "50%", padding: 10, color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
                aria-label="Previous">
                <ChevronLeft size={20} />
              </button>
              <span style={{ minWidth: 40, textAlign: "center", fontSize: 12, fontFamily: "monospace", color: "rgba(255,255,255,0.3)" }}>
                {activeIndex + 1} / {count}
              </span>
              <button onClick={handleNext} style={{ borderRadius: "50%", padding: 10, color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
                aria-label="Next">
                <ChevronRight size={20} />
              </button>
            </div>

            {activeItem.href && (
              <a
                href={activeItem.href}
                style={{
                  display: "flex", alignItems: "center", gap: 8, borderRadius: 50,
                  background: "#fff", padding: "10px 20px",
                  fontSize: 14, fontWeight: 600, color: "#000", textDecoration: "none",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              >
                Explore <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
