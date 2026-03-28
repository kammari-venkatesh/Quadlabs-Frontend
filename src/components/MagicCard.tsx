import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

interface MagicCardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  gradientSize?: number;
}

export function MagicCard({
  children,
  style = {},
  gradientSize = 300,
}: MagicCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const [hover, setHover] = useState(false);

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      mx.set(e.clientX - r.left);
      my.set(e.clientY - r.top);
    },
    [mx, my]
  );

  useEffect(() => { mx.set(-500); my.set(-500); }, []);

  const glow = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mx}px ${my}px, rgba(168,85,247,0.12), transparent 70%)`;
  const border = useMotionTemplate`radial-gradient(${gradientSize * 1.4}px circle at ${mx}px ${my}px, rgba(168,85,247,0.35), rgba(255,255,255,0.04) 70%)`;

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ position: "relative", borderRadius: 16, ...style }}
    >
      {/* Glow border */}
      <motion.div
        style={{
          position: "absolute",
          inset: -1,
          borderRadius: "inherit",
          background: border,
          zIndex: 0,
          pointerEvents: "none",
        }}
        animate={{ opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
      {/* Inner card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: "#0a0a0a",
          borderRadius: "inherit",
          overflow: "hidden",
          height: "100%",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            background: glow,
            zIndex: 0,
            pointerEvents: "none",
            borderRadius: "inherit",
          }}
          animate={{ opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
        <div style={{ position: "relative", zIndex: 1, height: "100%" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
