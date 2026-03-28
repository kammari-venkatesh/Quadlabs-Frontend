import { useRef, useState, type ReactNode, type MouseEvent } from "react";

export function Card3D({ children, intensity = 12 }: { children: ReactNode; intensity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tf, setTf] = useState("perspective(800px) rotateX(0) rotateY(0)");
  const [tr, setTr] = useState("transform 0.6s cubic-bezier(0.2,0,0,1)");

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * intensity;
    const y = ((e.clientY - top) / height - 0.5) * -intensity;
    setTf(`perspective(800px) rotateY(${x}deg) rotateX(${y}deg) scale3d(1.02,1.02,1.02)`);
    setTr("transform 0.1s ease-out");
  };

  const onLeave = () => {
    setTf("perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)");
    setTr("transform 0.6s cubic-bezier(0.2,0,0,1)");
  };

  return (
    <div
      ref={ref}
      style={{ transform: tf, transition: tr, transformStyle: "preserve-3d" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
}
