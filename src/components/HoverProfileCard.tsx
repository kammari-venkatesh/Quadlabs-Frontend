import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Profile {
  name: string;
  role: string;
  bio: string;
  location: string;
  expertise: string[];
  image: string;
}

export function HoverProfileCard({
  profile,
  children,
}: {
  profile: Profile;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            style={{
              position: "absolute",
              bottom: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              marginBottom: 14,
              zIndex: 60,
              width: 300,
            }}
          >
            <div
              style={{
                background: "#111",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16,
                padding: 20,
                boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(168,85,247,0.08)",
              }}
            >
              {/* Arrow */}
              <div
                style={{
                  position: "absolute",
                  bottom: -7,
                  left: "50%",
                  transform: "translateX(-50%) rotate(45deg)",
                  width: 14,
                  height: 14,
                  background: "#111",
                  borderRight: "1px solid rgba(255,255,255,0.08)",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              />
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                <img
                  src={profile.image}
                  alt={profile.name}
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid rgba(168,85,247,0.3)",
                  }}
                />
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
                    {profile.name}
                  </div>
                  <div style={{ color: "#a855f7", fontSize: 13, fontWeight: 500 }}>
                    {profile.role}
                  </div>
                </div>
              </div>
              <p style={{ color: "#888", fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>
                {profile.bio}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 12, color: "#666", marginBottom: 12 }}>
                <span>📍 {profile.location}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {profile.expertise.map((s) => (
                  <span
                    key={s}
                    style={{
                      padding: "4px 10px",
                      fontSize: 11,
                      fontWeight: 500,
                      borderRadius: 20,
                      background: "rgba(168,85,247,0.1)",
                      color: "#c084fc",
                      border: "1px solid rgba(168,85,247,0.15)",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
