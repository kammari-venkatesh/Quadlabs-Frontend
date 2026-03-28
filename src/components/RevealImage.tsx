import { useRef, useState, useCallback, type MouseEvent } from "react";

export function RevealImage({
  src,
  alt = "",
  style = {},
  revealRadius = 120,
}: {
  src: string;
  alt?: string;
  style?: React.CSSProperties;
  revealRadius?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -999, y: -999 });
  const [hover, setHover] = useState(false);

  const onMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        cursor: "crosshair",
        ...style,
      }}
    >
      {/* Grayscale base */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          filter: "grayscale(100%) contrast(1.1) brightness(0.8)",
        }}
      />
      {/* Color reveal */}
      <img
        src={src}
        alt=""
        loading="lazy"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          clipPath: hover
            ? `circle(${revealRadius}px at ${pos.x}px ${pos.y}px)`
            : `circle(0px at ${pos.x}px ${pos.y}px)`,
          transition: "clip-path 0.2s cubic-bezier(0.2,0,0,1)",
          filter: "saturate(1.2)",
        }}
      />
      {/* Glow ring */}
      {hover && (
        <div
          style={{
            position: "absolute",
            width: revealRadius * 2,
            height: revealRadius * 2,
            left: pos.x - revealRadius,
            top: pos.y - revealRadius,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 65%)",
            border: "1px solid rgba(168,85,247,0.12)",
            pointerEvents: "none",
          }}
        />
      )}
      {/* Bottom fade */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 50%)",
          pointerEvents: "none",
          opacity: hover ? 0 : 1,
          transition: "opacity 0.4s ease",
        }}
      />
    </div>
  );
}
