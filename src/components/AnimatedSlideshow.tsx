import * as React from "react";
import { motion, MotionConfig } from "framer-motion";

interface CtxVal {
  active: number;
  set: (i: number) => void;
}

const Ctx = React.createContext<CtxVal>({ active: 0, set: () => {} });

export function HoverSlider({
  children,
  defaultSlide = 0,
  style = {},
}: {
  children: React.ReactNode;
  defaultSlide?: number;
  style?: React.CSSProperties;
}) {
  const [active, setActive] = React.useState(defaultSlide);
  return (
    <Ctx.Provider value={{ active, set: setActive }}>
      <div style={style}>{children}</div>
    </Ctx.Provider>
  );
}

export function TextStaggerHover({
  text,
  index,
  style = {},
}: {
  text: string;
  index: number;
  style?: React.CSSProperties;
}) {
  const { active, set } = React.useContext(Ctx);
  const chars = text.split("");
  const isActive = active === index;

  return (
    <span
      onMouseEnter={() => set(index)}
      style={{
        display: "inline-block",
        overflow: "hidden",
        cursor: "pointer",
        ...style,
      }}
    >
      {chars.map((c, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", position: "relative" }}>
          <MotionConfig
            transition={{ delay: i * 0.018, duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.span
              style={{ display: "inline-block", opacity: isActive ? 0 : 0.3 }}
              animate={{ y: isActive ? "-120%" : "0%" }}
            >
              {c === " " ? "\u00A0" : c}
            </motion.span>
            <motion.span
              style={{ display: "inline-block", position: "absolute", left: 0, top: 0 }}
              animate={{ y: isActive ? "0%" : "120%" }}
            >
              {c === " " ? "\u00A0" : c}
            </motion.span>
          </MotionConfig>
        </span>
      ))}
    </span>
  );
}

const clipV = {
  visible: { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
  hidden: { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
};

export function HoverSliderImageWrap({
  children,
  style = {},
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div className="slideshow-stack" style={{ overflow: "hidden", borderRadius: 12, ...style }}>
      {children}
    </div>
  );
}

export function HoverSliderImage({
  index,
  imageUrl,
}: {
  index: number;
  imageUrl: string;
}) {
  const { active } = React.useContext(Ctx);
  return (
    <motion.img
      src={imageUrl}
      alt=""
      loading="lazy"
      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      variants={clipV}
      animate={active === index ? "visible" : "hidden"}
      transition={{ ease: [0.33, 1, 0.68, 1], duration: 0.85 }}
    />
  );
}
