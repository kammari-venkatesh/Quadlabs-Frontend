import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";

/* ── UI Components ── */
import { RevealWaveImage } from "./components/ui/reveal-wave-image";
import { AnimatedLetterText } from "./components/ui/potfolio-text";
import { HoverPreview } from "./components/ui/hover-preview";
import { Map, MapMarker, MapControls } from "./components/ui/map";
import { MagicCard } from "./components/MagicCard";
import { Card3D } from "./components/Card3D";
import { RevealImage } from "./components/RevealImage";
import {
  HoverSlider,
  TextStaggerHover,
  HoverSliderImageWrap,
  HoverSliderImage,
} from "./components/AnimatedSlideshow";
import { HoverProfileCard } from "./components/HoverProfileCard";
import { FocusRail, type FocusRailItem } from "./components/ui/focus-rail";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { DynamicIslandNav } from "./components/DynamicIslandNav";
import { LuminaInteractiveList } from "./components/ui/lumina-interactive-list";

import "./index.css";

/* ═══════════════════════════════════════════════ */
/*  DATA                                           */
/* ═══════════════════════════════════════════════ */
const TEAM = [
  {
    name: "Ayesha Khan",
    role: "Creative Director",
    bio: "Visionary designer with 10+ years crafting brand identities that inspire belief and action.",
    location: "Hyderabad, India",
    expertise: ["Brand Strategy", "UI/UX", "Art Direction"],
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=650&fit=crop&crop=face",
    num: "01",
  },
  {
    name: "Marcus Chen",
    role: "Lead Developer",
    bio: "Full-stack architect turning complex ideas into elegant, performant code that pushes boundaries.",
    location: "Hyderabad, India",
    expertise: ["React", "Node.js", "WebGL"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=650&fit=crop&crop=face",
    num: "02",
  },
  {
    name: "Sofia Rivera",
    role: "Strategy Lead",
    bio: "Data-driven strategist who finds the sweet spot between business goals and human needs.",
    location: "Hyderabad, India",
    expertise: ["Growth", "Analytics", "Product"],
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=650&fit=crop&crop=face",
    num: "03",
  },
  {
    name: "James Okafor",
    role: "Motion Designer",
    bio: "Brings interfaces to life with fluid animations — every pixel tells a story of hope.",
    location: "Hyderabad, India",
    expertise: ["Animation", "3D", "Interaction"],
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=650&fit=crop&crop=face",
    num: "04",
  },
];

const SLIDES = [
  { id: "s1", title: "We design with purpose", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop" },
  { id: "s2", title: "We build with precision", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=500&fit=crop" },
  { id: "s3", title: "We grow with intention", image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&h=500&fit=crop" },
  { id: "s4", title: "We move with emotion", image: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?w=800&h=500&fit=crop" },
];

const SERVICES_PREVIEW: Record<string, { image: string; title: string; subtitle: string }> = {
  branding: {
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=560&h=320&fit=crop",
    title: "Brand Identity",
    subtitle: "Visual languages that resonate and endure",
  },
  development: {
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=560&h=320&fit=crop",
    title: "Web Development",
    subtitle: "Lightning-fast sites with cutting-edge tech",
  },
  strategy: {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=560&h=320&fit=crop",
    title: "Growth Strategy",
    subtitle: "Data-informed strategies for real results",
  },
  motion: {
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=560&h=320&fit=crop",
    title: "Motion Design",
    subtitle: "Animations that bring products to life",
  },
};

const MARQUEE = ["Design", "Strategy", "Development", "Motion", "Branding", "Innovation", "Digital", "Hope"];

const PORTFOLIO_ITEMS: FocusRailItem[] = [
  {
    id: 1,
    title: "Neon Luxe",
    description: "A luxury fashion brand redefined for the digital age with bold WebGL experiences.",
    meta: "Branding • WebGL",
    imageSrc: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1000&auto=format&fit=crop",
    href: "#portfolio",
  },
  {
    id: 2,
    title: "Skyline AI",
    description: "An AI-powered SaaS dashboard with real-time data visualization and clean UI.",
    meta: "Product • UI/UX",
    imageSrc: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1000&auto=format&fit=crop",
    href: "#portfolio",
  },
  {
    id: 3,
    title: "Terra Homes",
    description: "Sustainable architecture firm's digital presence — earthy tones, bold typography.",
    meta: "Web • Strategy",
    imageSrc: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1000&auto=format&fit=crop",
    href: "#portfolio",
  },
  {
    id: 4,
    title: "Pulse Fitness",
    description: "An immersive mobile app with motion-rich animations and gamified workout tracking.",
    meta: "Mobile • Motion",
    imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
    href: "#portfolio",
  },
  {
    id: 5,
    title: "Deep Tides",
    description: "An ocean conservation platform telling stories through interactive scroll experiences.",
    meta: "Impact • Dev",
    imageSrc: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=1000&auto=format&fit=crop",
    href: "#portfolio",
  },
];

/* ═══════════════════════════════════════════════ */
/*  HELPERS                                        */
/* ═══════════════════════════════════════════════ */
const wrap: React.CSSProperties = { maxWidth: 1300, margin: "0 auto", padding: "0 32px" };

function FadeUp({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Label({ children }: { children: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
      <div style={{ width: 30, height: 1, background: "#a855f7" }} />
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#a855f7" }}>
        {children}
      </span>
    </div>
  );
}

function Divider() {
  return (
    <div style={wrap}>
      <div style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
/*  SECTIONS                                       */
/* ═══════════════════════════════════════════════ */

/* ── Marquee Strip ── */
function MarqueeStrip() {
  return (
    <div style={{ padding: "20px 0", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)", overflow: "hidden" }}>
      <div className="marquee-track">
        {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((w, i) => (
          <span key={i} style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: i % 2 === 0 ? "rgba(255,255,255,0.08)" : "rgba(168,85,247,0.2)" }}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── About ── */
function About() {
  const stats = [
    { n: "120+", l: "Projects" },
    { n: "4", l: "Members" },
    { n: "98%", l: "Satisfaction" },
    { n: "15+", l: "Countries" },
  ];
  return (
    <section id="about" style={{ padding: "140px 0" }}>
      <div style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
        <div>
          <Label>About</Label>
          <FadeUp>
            <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3.6rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: 30 }}>
              <AnimatedLetterText text="Hope is not a strategy." letterToReplace="o" className="text-[clamp(2.2rem,4vw,3.6rem)]" />
              <br />
              <span style={{ color: "rgba(255,255,255,0.15)" }}>It's our foundation.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.12}>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}>
              Founded in Hyderabad, India — Hope Agency was born from a simple belief: design should inspire optimism. We're a tight-knit team of four who chose quality over quantity.
            </p>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 16, lineHeight: 1.8 }}>
              Every project is a chance to prove that thoughtful design, clean code, and strategic thinking can create experiences that make people believe in something better.
            </p>
          </FadeUp>
        </div>
        <FadeUp delay={0.2}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {stats.map((s, i) => (
              <MagicCard key={s.l}>
                <div style={{ padding: "40px 20px", textAlign: "center" }}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 150 }}
                  >
                    <span className="gradient-text" style={{ fontSize: 48, fontWeight: 800, letterSpacing: "-0.03em" }}>{s.n}</span>
                    <span style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.25)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", marginTop: 8 }}>{s.l}</span>
                  </motion.div>
                </div>
              </MagicCard>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ── Team ── */
function Team() {
  return (
    <section id="team" style={{ padding: "140px 0", position: "relative", overflow: "hidden" }}>
      <div className="glow-orb" style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 400, borderRadius: "50%", background: "rgba(168,85,247,0.04)", filter: "blur(180px)" }} />
      <div style={{ ...wrap, position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 20 }}>
          <div>
            <Label>The Team</Label>
            <FadeUp>
              <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3.6rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
                Four minds,<br /><span style={{ color: "rgba(255,255,255,0.15)" }}>one mission.</span>
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.1}>
            <p style={{ color: "rgba(255,255,255,0.3)", maxWidth: 380, fontSize: 15, lineHeight: 1.7, textAlign: "right" }}>
              Each member brings a unique lens. Together, we see the full picture. Hover to explore.
            </p>
          </FadeUp>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
          {TEAM.map((m, i) => (
            <FadeUp key={m.name} delay={i * 0.1}>
              <Card3D intensity={10}>
                <MagicCard>
                  <div style={{ position: "relative" }}>
                    <RevealImage src={m.image} style={{ width: "100%", aspectRatio: "3/4" }} revealRadius={100} />
                    <span style={{ position: "absolute", top: 14, left: 14, fontSize: 72, fontWeight: 900, color: "rgba(255,255,255,0.03)", lineHeight: 1, userSelect: "none" }}>{m.num}</span>
                  </div>
                  <div style={{ padding: "18px 20px 22px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                      <HoverProfileCard profile={m}>
                        <span
                          style={{ color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer", transition: "color 0.3s" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#a855f7")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#fff")}
                        >
                          {m.name}
                        </span>
                      </HoverProfileCard>
                      <ArrowUpRight size={14} style={{ color: "rgba(255,255,255,0.15)" }} />
                    </div>
                    <p style={{ color: "rgba(168,85,247,0.6)", fontSize: 13, fontWeight: 500, marginBottom: 14 }}>{m.role}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {m.expertise.map((s) => (
                        <span key={s} style={{ padding: "5px 10px", fontSize: 10, fontWeight: 600, borderRadius: 20, background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.25)", border: "1px solid rgba(255,255,255,0.04)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </MagicCard>
              </Card3D>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Vision (Animated Slideshow) ── */
function Vision() {
  return (
    <section id="vision" style={{ padding: "140px 0", position: "relative" }}>
      <div style={{ position: "absolute", bottom: 0, right: 0, width: 500, height: 400, borderRadius: "50%", background: "rgba(236,72,153,0.04)", filter: "blur(160px)" }} />
      <div style={{ ...wrap, position: "relative", zIndex: 2 }}>
        <Label>Our Vision</Label>
        <FadeUp>
          <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3.6rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: 50 }}>
            What drives<br /><span style={{ color: "rgba(255,255,255,0.15)" }}>us forward.</span>
          </h2>
        </FadeUp>
        <FadeUp delay={0.15}>
          <HoverSlider defaultSlide={0} style={{ borderRadius: 24, border: "1px solid rgba(255,255,255,0.05)", background: "#050507", padding: 50 }}>
            <div style={{ display: "flex", gap: 60, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: 14 }}>
                {SLIDES.map((s, i) => (
                  <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontSize: 11, fontFamily: "monospace", color: "rgba(255,255,255,0.1)", width: 24 }}>{String(i + 1).padStart(2, "0")}</span>
                    <TextStaggerHover index={i} text={s.title} style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)", fontWeight: 800, textTransform: "uppercase", color: "#fff", letterSpacing: "-0.02em" }} />
                  </div>
                ))}
              </div>
              <HoverSliderImageWrap style={{ flex: "1 1 400px", aspectRatio: "16/10", borderRadius: 14 }}>
                {SLIDES.map((s, i) => (
                  <HoverSliderImage key={s.id} index={i} imageUrl={s.image} />
                ))}
              </HoverSliderImageWrap>
            </div>
          </HoverSlider>
        </FadeUp>
      </div>
    </section>
  );
}

/* ── Services (Hover Preview) ── */
function Services() {
  return (
    <section id="services" style={{ padding: "140px 0" }}>
      <div style={wrap}>
        <Label>Services</Label>
        <FadeUp>
          <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3.6rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: 50 }}>
            What we<br /><span style={{ color: "rgba(255,255,255,0.15)" }}>do best.</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.15}>
          <HoverPreview previewData={SERVICES_PREVIEW}>
            {({ HoverLink }) => (
              <div style={{ fontSize: "clamp(1.3rem, 3vw, 2.2rem)", lineHeight: 1.7, color: "rgba(255,255,255,0.35)", fontWeight: 400 }}>
                <p style={{ marginBottom: "1.5em" }}>
                  We craft unforgettable{" "}
                  <HoverLink previewKey="branding">brand identities</HoverLink>{" "}
                  that tell your story. Our team builds blazing-fast{" "}
                  <HoverLink previewKey="development">web experiences</HoverLink>{" "}
                  with cutting-edge technology.
                </p>
                <p style={{ marginBottom: "1.5em" }}>
                  Every project starts with a clear{" "}
                  <HoverLink previewKey="strategy">growth strategy</HoverLink>{" "}
                  rooted in data and empathy. Then we add the magic —{" "}
                  <HoverLink previewKey="motion">motion design</HoverLink>{" "}
                  that transforms interfaces into living, breathing narratives.
                </p>
              </div>
            )}
          </HoverPreview>
        </FadeUp>
      </div>
    </section>
  );
}

/* ── Location Map (Hyderabad) ── */
function Location() {
  return (
    <section id="location" style={{ padding: "140px 0" }}>
      <div style={wrap}>
        <Label>Find Us</Label>
        <FadeUp>
          <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3.6rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: 50 }}>
            Based in<br /><span className="gradient-text">Hyderabad.</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24 }}>
            {/* Map */}
            <div style={{ borderRadius: 24, overflow: "hidden", border: "1px solid rgba(255,255,255,0.05)", height: 480, position: "relative" }}>
              <Map
                theme="dark"
                center={[78.4867, 17.385]}
                zoom={11}
                scrollZoom={false}
              >
                <MapControls position="bottom-right" />
                <MapMarker longitude={78.4867} latitude={17.385}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ background: "#a855f7", borderRadius: "50%", width: 16, height: 16, border: "3px solid #fff", boxShadow: "0 0 20px rgba(168,85,247,0.5)" }} />
                    <div style={{ marginTop: 6, background: "#111", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "6px 12px", whiteSpace: "nowrap", fontSize: 11, fontWeight: 600, color: "#fff" }}>
                      Hope Agency HQ
                    </div>
                  </div>
                </MapMarker>
              </Map>
            </div>

            {/* Info cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <MagicCard>
                <div style={{ padding: 28 }}>
                  <MapPin size={20} style={{ color: "#a855f7", marginBottom: 14 }} />
                  <h4 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Office</h4>
                  <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, lineHeight: 1.7 }}>
                    HITEC City, Madhapur<br />
                    Hyderabad, Telangana 500081<br />
                    India
                  </p>
                </div>
              </MagicCard>
              <MagicCard>
                <div style={{ padding: 28 }}>
                  <Mail size={20} style={{ color: "#a855f7", marginBottom: 14 }} />
                  <h4 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Email</h4>
                  <a href="mailto:hello@hopeagency.in" style={{ color: "rgba(255,255,255,0.35)", fontSize: 14, textDecoration: "none", transition: "color 0.3s" }}
                    onMouseEnter={(e) => e.currentTarget.style.color = "#a855f7"}
                    onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.35)"}
                  >
                    hello@hopeagency.in
                  </a>
                </div>
              </MagicCard>
              <MagicCard>
                <div style={{ padding: 28 }}>
                  <Phone size={20} style={{ color: "#a855f7", marginBottom: 14 }} />
                  <h4 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Phone</h4>
                  <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 14 }}>+91 40 1234 5678</p>
                </div>
              </MagicCard>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ── Featured Work (Lumina WebGL Interactive Slider) ── */
function FeaturedWork() {
  return (
    <section id="featured" style={{ position: "relative" }}>
      <LuminaInteractiveList />
    </section>
  );
}

/* ── Portfolio Rail ── */
function Portfolio() {
  return (
    <section id="portfolio" style={{ padding: "140px 0" }}>
      <div style={{ ...wrap, marginBottom: 40 }}>
        <Label>Portfolio</Label>
        <FadeUp>
          <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3.6rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}>
            Selected<br /><span style={{ color: "rgba(255,255,255,0.15)" }}>projects.</span>
          </h2>
        </FadeUp>
      </div>
      <FadeUp delay={0.15}>
        <FocusRail
          items={PORTFOLIO_ITEMS}
          autoPlay={false}
          loop={true}
          className="rounded-none"
        />
      </FadeUp>
    </section>
  );
}

/* ── Contact CTA ── */
function Contact() {
  return (
    <section id="contact" style={{ padding: "160px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, borderRadius: "50%", background: "rgba(168,85,247,0.06)", filter: "blur(180px)" }} />
      <div style={{ ...wrap, textAlign: "center", position: "relative", zIndex: 2 }}>
        <FadeUp>
          <AnimatedLetterText text="Hope starts here." letterToReplace="o" className="text-[clamp(2.5rem,6vw,5.5rem)]" />
        </FadeUp>
        <FadeUp delay={0.15}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 18, maxWidth: 460, margin: "30px auto 40px", lineHeight: 1.7 }}>
            Drop us a line from Hyderabad or anywhere in the world. Let's create something meaningful together.
          </p>
        </FadeUp>
        <FadeUp delay={0.25}>
          <motion.a
            href="mailto:hello@hopeagency.in"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "18px 40px", borderRadius: 50,
              background: "#fff", color: "#000",
              fontWeight: 700, fontSize: 15, textDecoration: "none",
              transition: "all 0.4s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#a855f7"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#fff"; (e.currentTarget as HTMLElement).style.color = "#000"; }}
          >
            <Mail size={17} /> hello@hopeagency.in <ArrowUpRight size={15} />
          </motion.a>
        </FadeUp>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.04)", padding: "30px 0" }}>
      <div style={{ ...wrap, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontWeight: 800, fontSize: 16 }}>HOPE<span style={{ color: "#a855f7" }}>.</span></span>
          <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 13 }}>© 2025 — Hyderabad, India</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["Gh", "Tw", "Li", "Ig"].map((s) => (
            <a key={s} href="#" style={{
              width: 38, height: 38, borderRadius: "50%",
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "rgba(255,255,255,0.2)", fontSize: 12, fontWeight: 600,
              textDecoration: "none", transition: "all 0.3s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.color = "rgba(255,255,255,0.2)"; }}
            >{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════ */
/*  APP                                            */
/* ═══════════════════════════════════════════════ */
export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="noise" style={{ minHeight: "100vh", background: "#020202" }}>
      {/* Dynamic Island Navbar */}
      <DynamicIslandNav />

      {/* 1. HERO — Dithered B&W reveal effect */}
      <section style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
        {/* WebGL dithered image with flashlight reveal — falls back to CSS if WebGL disabled */}
        <ErrorBoundary fallback={
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop')",
            backgroundSize: "cover", backgroundPosition: "center",
            filter: "grayscale(1) contrast(1.2) brightness(0.5)",
          }} />
        }>
          <RevealWaveImage
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop"
            waveSpeed={0.3}
            waveFrequency={1.2}
            waveAmplitude={0.4}
            revealRadius={0.45}
            revealSoftness={0.8}
            pixelSize={2}
            mouseRadius={0.35}
            className="absolute inset-0 w-full h-full"
          />
        </ErrorBoundary>

        {/* Gradient overlays */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(2,2,2,0.85) 0%, rgba(2,2,2,0.3) 40%, transparent 70%)", pointerEvents: "none", zIndex: 2 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(2,2,2,0.6) 0%, transparent 50%)", pointerEvents: "none", zIndex: 2 }} />

        {/* Hero content */}
        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 0 80px", ...wrap }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 30 }}
          >
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#a855f7" }} />
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Hope Agency — Hyderabad
            </span>
          </motion.div>

          {/* Heading */}
          <div style={{ overflow: "hidden", marginBottom: 6 }}>
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              style={{ fontSize: "clamp(3rem, 9vw, 8rem)", fontWeight: 800, color: "#fff", lineHeight: 0.92, letterSpacing: "-0.04em", margin: 0 }}
            >
              HOPE
            </motion.h1>
          </div>
          <div style={{ overflow: "hidden", marginBottom: 40 }}>
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
              className="text-outline"
              style={{ fontSize: "clamp(3rem, 9vw, 8rem)", fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.04em", margin: 0 }}
            >
              AGENCY
            </motion.h1>
          </div>

          {/* Bottom row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}
          >
            <p style={{ color: "rgba(255,255,255,0.35)", maxWidth: 440, fontSize: 16, lineHeight: 1.7 }}>
              Four minds, one mission. We engineer immersive digital experiences from Hyderabad to the world.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "16px 32px", borderRadius: 50,
                border: "1px solid rgba(255,255,255,0.15)", color: "#fff",
                fontSize: 14, fontWeight: 600, textDecoration: "none",
                backdropFilter: "blur(12px)", background: "rgba(255,255,255,0.04)",
              }}
            >
              Start a Project <ArrowUpRight size={15} />
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 2 }}
          style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 10 }}
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            style={{ width: 20, height: 34, borderRadius: 20, border: "1px solid rgba(255,255,255,0.25)", display: "flex", justifyContent: "center", paddingTop: 6 }}
          >
            <div style={{ width: 3, height: 8, borderRadius: 3, background: "rgba(255,255,255,0.4)" }} />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Marquee */}
      <MarqueeStrip />

      {/* 3. About */}
      <ErrorBoundary><About /></ErrorBoundary>
      <Divider />

      {/* 4. Team */}
      <ErrorBoundary><Team /></ErrorBoundary>
      <Divider />

      {/* 5. Vision Slideshow */}
      <ErrorBoundary><Vision /></ErrorBoundary>
      <Divider />

      {/* 6. Services with Hover Previews */}
      <ErrorBoundary><Services /></ErrorBoundary>
      <Divider />

      {/* 7. Featured Work — Lumina WebGL Slider */}
      <ErrorBoundary><FeaturedWork /></ErrorBoundary>
      <Divider />

      {/* 8. Portfolio — 3D Focus Rail */}
      <ErrorBoundary><Portfolio /></ErrorBoundary>
      <Divider />

      {/* 9. Location Map — Hyderabad */}
      <ErrorBoundary><Location /></ErrorBoundary>
      <Divider />

      {/* 10. Contact CTA */}
      <ErrorBoundary><Contact /></ErrorBoundary>

      {/* Footer */}
      <Footer />
    </div>
  );
}
