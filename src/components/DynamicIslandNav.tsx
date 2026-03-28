import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export function DynamicIslandNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed",
        top: 16,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 400, damping: 35 }}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: scrolled ? 6 : 0,
          background: "rgba(10, 10, 10, 0.85)",
          backdropFilter: "blur(20px) saturate(1.8)",
          WebkitBackdropFilter: "blur(20px) saturate(1.8)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: scrolled
            ? "0 8px 32px rgba(0,0,0,0.5), 0 0 0 0.5px rgba(255,255,255,0.06) inset"
            : "0 4px 16px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(255,255,255,0.06) inset",
          overflow: "hidden",
          cursor: "default",
        }}
        animate={{
          borderRadius: scrolled ? 28 : 50,
          paddingLeft: scrolled ? 24 : 20,
          paddingRight: scrolled ? 24 : 20,
          paddingTop: scrolled ? 12 : 10,
          paddingBottom: scrolled ? 12 : 10,
          height: scrolled ? 52 : 44,
        }}
      >
        {/* Logo — always visible */}
        <motion.a
          href="#"
          layout="position"
          style={{
            fontWeight: 800,
            fontSize: 15,
            color: "#fff",
            textDecoration: "none",
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
            lineHeight: 1,
          }}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          HOPE<span style={{ color: "#a855f7" }}>.</span>
        </motion.a>

        {/* Dot separator — visible when collapsed */}
        <AnimatePresence>
          {!scrolled && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: "rgba(168, 85, 247, 0.5)",
                marginLeft: 8,
                marginRight: 8,
                flexShrink: 0,
              }}
            />
          )}
        </AnimatePresence>

        {/* Notch indicator — visible when collapsed */}
        <AnimatePresence>
          {!scrolled && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                fontSize: 10,
                color: "rgba(255,255,255,0.35)",
                fontWeight: 600,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              AGENCY
            </motion.span>
          )}
        </AnimatePresence>

        {/* Divider — visible when expanded */}
        <AnimatePresence>
          {scrolled && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 1 }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              style={{
                height: 16,
                background: "rgba(255,255,255,0.1)",
                marginLeft: 14,
                marginRight: 10,
                flexShrink: 0,
              }}
            />
          )}
        </AnimatePresence>

        {/* Nav links — visible when expanded */}
        <AnimatePresence>
          {scrolled && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                overflow: "hidden",
              }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    textDecoration: "none",
                    fontSize: 13,
                    fontWeight: 500,
                    padding: "6px 12px",
                    borderRadius: 20,
                    whiteSpace: "nowrap",
                    transition: "color 0.25s, background 0.25s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#fff";
                    e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA button — visible when expanded */}
        <AnimatePresence>
          {scrolled && (
            <motion.a
              href="mailto:hello@hopeagency.in"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.15, duration: 0.25 }}
              style={{
                marginLeft: 10,
                padding: "6px 16px",
                borderRadius: 20,
                background: "#a855f7",
                color: "#fff",
                fontSize: 12,
                fontWeight: 600,
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "background 0.25s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#9333ea")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#a855f7")}
            >
              Let's Talk
            </motion.a>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.nav>
  );
}
