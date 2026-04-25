import React, { useState, useEffect, useRef } from "react";
import heroImg from "./assets/hero.jpg";
import post1 from "./assets/instagram/post1.jpg";
import post2 from "./assets/instagram/post2.jpg";
import post3 from "./assets/instagram/post3.jpg";
import post4 from "./assets/instagram/post4.jpg";
import post5 from "./assets/instagram/post5.jpg";

// New workshop images
import img1 from "./assets/images/WhatsApp Image 2026-04-25 at 20.57.16 (1).jpeg";
import img2 from "./assets/images/WhatsApp Image 2026-04-25 at 20.57.16 (2).jpeg";
import img3 from "./assets/images/WhatsApp Image 2026-04-25 at 20.57.16.jpeg";
import img4 from "./assets/images/WhatsApp Image 2026-04-25 at 20.57.57 (1).jpeg";
import img5 from "./assets/images/WhatsApp Image 2026-04-25 at 20.57.57.jpeg";
import img6 from "./assets/images/WhatsApp Image 2026-04-25 at 20.57.58.jpeg";
import img7 from "./assets/images/WhatsApp Image 2026-04-25 at 20.57.59 (1).jpeg";
import img8 from "./assets/images/WhatsApp Image 2026-04-25 at 20.58.00.jpeg";
import img9 from "./assets/images/WhatsApp Image 2026-04-25 at 20.58.01 (1).jpeg";
import img10 from "./assets/images/WhatsApp Image 2026-04-25 at 20.58.01.jpeg";

// ============================================================================
// WOODWORK WORKSHOP — SHOWCASE SITE
// Aesthetic: editorial / craft-forward. Warm earth palette, serif display type,
// generous whitespace, paper-grain texture, slow reveals. One page, single file.
// ----------------------------------------------------------------------------
// Note: this site uses Google Fonts (Fraunces + Inter Tight). They're loaded
// via a <link> injected at runtime so this drops in cleanly anywhere.
// ============================================================================

const PALETTE = {
  paper: "#F2EBDD",
  paperDeep: "#E8DFCB",
  ink: "#231C16",
  inkSoft: "#4A3E32",
  walnut: "#5C3A1E",
  rust: "#B5562D",
  oak: "#A07747",
  shadow: "rgba(35, 28, 22, 0.12)",
};

// ---------- tiny hook: reveal on scroll ----------
function useReveal(options = {}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!ref.current || shown) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15, ...options }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [shown]);
  return [ref, shown];
}

// ---------- inject fonts + base styles once ----------
function useBaseStyles() {
  useEffect(() => {
    if (document.getElementById("__woodwork_fonts")) return;
    const link = document.createElement("link");
    link.id = "__woodwork_fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Inter+Tight:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.id = "__woodwork_styles";
    style.textContent = `
      :root {
        --paper: ${PALETTE.paper};
        --paper-deep: ${PALETTE.paperDeep};
        --ink: ${PALETTE.ink};
        --ink-soft: ${PALETTE.inkSoft};
        --walnut: ${PALETTE.walnut};
        --rust: ${PALETTE.rust};
        --oak: ${PALETTE.oak};
      }
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; }
      body {
        background: var(--paper);
        color: var(--ink);
        font-family: 'Inter Tight', -apple-system, sans-serif;
        font-weight: 400;
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;
      }
      .ww-serif { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
      .ww-paper-grain {
        background-color: var(--paper);
        background-image:
          radial-gradient(circle at 20% 30%, rgba(92,58,30,0.04) 0%, transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(181,86,45,0.05) 0%, transparent 45%),
          url("data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.14 0 0 0 0 0.11 0 0 0 0 0.08 0 0 0 0.18 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>");
      }
      .ww-fade-up { opacity: 0; transform: translateY(28px); transition: opacity 1s cubic-bezier(.2,.7,.2,1), transform 1s cubic-bezier(.2,.7,.2,1); }
      .ww-fade-up.in { opacity: 1; transform: translateY(0); }
      .ww-fade-in { opacity: 0; transition: opacity 1.4s ease; }
      .ww-fade-in.in { opacity: 1; }
      .ww-marquee { display: flex; gap: 4rem; animation: ww-marq 38s linear infinite; white-space: nowrap; }
      @keyframes ww-marq {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .ww-link {
        position: relative;
        color: var(--ink);
        text-decoration: none;
        padding-bottom: 2px;
      }
      .ww-link::after {
        content: '';
        position: absolute;
        left: 0; bottom: 0;
        width: 100%; height: 1px;
        background: currentColor;
        transform-origin: right center;
        transform: scaleX(0);
        transition: transform .5s cubic-bezier(.2,.7,.2,1);
      }
      .ww-link:hover::after { transform-origin: left center; transform: scaleX(1); }
      .ww-btn {
        display: inline-flex; align-items: center; gap: 12px;
        padding: 18px 28px;
        background: var(--ink);
        color: var(--paper);
        border: none;
        font-family: 'Inter Tight', sans-serif;
        font-size: 13px; letter-spacing: 0.18em; text-transform: uppercase;
        cursor: pointer;
        transition: background .35s ease, transform .35s ease;
      }
      .ww-btn:hover { background: var(--walnut); transform: translateY(-2px); }
      .ww-btn .arrow { transition: transform .35s ease; }
      .ww-btn:hover .arrow { transform: translateX(6px); }

      .ww-piece-card { transition: transform .8s cubic-bezier(.2,.7,.2,1); }
      .ww-piece-card:hover { transform: translateY(-8px); }
      .ww-piece-card:hover .ww-piece-img { transform: scale(1.04); }
      .ww-piece-img { transition: transform 1.2s cubic-bezier(.2,.7,.2,1); }

      @keyframes ww-pulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.4); opacity: 0.5; }
      }

      @media (max-width: 1100px) {
        .ww-pieces-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .ww-pieces-grid > article { grid-column: span 1 !important; }
        .ww-bench-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .ww-awards-row { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 880px) {
        .ww-hero-grid { grid-template-columns: 1fr !important; }
        .ww-pieces-grid { grid-template-columns: 1fr !important; }
        .ww-pieces-grid > article { grid-column: span 1 !important; }
        .ww-process-grid { grid-template-columns: 1fr !important; }
        .ww-footer-grid { grid-template-columns: 1fr !important; }
        .ww-footer-cols { grid-template-columns: 1fr 1fr !important; }
        .ww-bench-grid { grid-template-columns: repeat(2, 1fr) !important; }
        .ww-display { font-size: clamp(56px, 14vw, 96px) !important; }
        .ww-section-title { font-size: clamp(40px, 9vw, 64px) !important; }
        .ww-nav { padding: 20px 24px !important; }
        .ww-section { padding: 80px 24px !important; }
      }
      @media (max-width: 560px) {
        .ww-footer-cols { grid-template-columns: 1fr !important; }
        .ww-bench-grid { grid-template-columns: 1fr !important; }
        .ww-awards-row { grid-template-columns: 1fr !important; }
      }
    `;
    document.head.appendChild(style);
  }, []);
}

// ============================================================================
// FURNITURE ILLUSTRATIONS — inline SVG, no network requests
// ============================================================================

// Reusable wood-grain background tinted by tone
function WoodTone({ tone = "walnut", id }) {
  const palette =
    tone === "walnut"
      ? { base: "#7A4A24", grain: "#5C3A1E", highlight: "#A07747" }
      : tone === "oak"
      ? { base: "#B8945F", grain: "#8B6B3D", highlight: "#D4B57F" }
      : tone === "cherry"
      ? { base: "#9C5A3A", grain: "#6B3520", highlight: "#C77F5A" }
      : tone === "ash"
      ? { base: "#C9B89A", grain: "#9C8870", highlight: "#E5D9C2" }
      : { base: "#9C5A2E", grain: "#6B3A1A", highlight: "#C77F4A" };
  return (
    <>
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.base} />
          <stop offset="100%" stopColor={palette.grain} />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#bg-${id})`} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          d={`M -50,${50 + i * 60} Q 100,${30 + i * 60} 200,${60 + i * 60} T 450,${40 + i * 60}`}
          stroke={palette.highlight}
          strokeWidth="0.6"
          fill="none"
          opacity={0.2 + (i % 3) * 0.05}
        />
      ))}
    </>
  );
}

function ChairArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="chair-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8DFCB" />
          <stop offset="100%" stopColor="#C9BFA4" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#chair-bg)" />
      <path d="M 80 0 L 200 0 L 320 500 L 200 500 Z" fill="#F2EBDD" opacity="0.45" />
      <g transform="translate(110, 140)">
        <rect x="20" y="0" width="140" height="14" rx="2" fill="#5C3A1E" />
        <rect x="22" y="14" width="6" height="90" fill="#5C3A1E" />
        <rect x="86" y="14" width="6" height="90" fill="#5C3A1E" />
        <rect x="152" y="14" width="6" height="90" fill="#5C3A1E" />
        <ellipse cx="90" cy="115" rx="100" ry="14" fill="#7A4A24" />
        <rect x="-10" y="115" width="200" height="6" fill="#5C3A1E" />
        <path d="M 10 121 L 0 240" stroke="#5C3A1E" strokeWidth="6" strokeLinecap="round" />
        <path d="M 170 121 L 180 240" stroke="#5C3A1E" strokeWidth="6" strokeLinecap="round" />
      </g>
      <ellipse cx="200" cy="395" rx="120" ry="8" fill="#231C16" opacity="0.18" />
    </svg>
  );
}

function TableArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#3A2818" />
      <path
        d="M 50 180 Q 80 160 130 165 Q 200 170 270 160 Q 330 155 360 175 L 365 320 Q 330 340 270 335 Q 200 330 130 335 Q 80 340 45 320 Z"
        fill="#A07747"
      />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          d={`M 50 ${190 + i * 22} Q 200 ${180 + i * 22} 360 ${195 + i * 22}`}
          stroke="#7A5A30"
          strokeWidth="0.8"
          fill="none"
          opacity="0.5"
        />
      ))}
      <ellipse cx="160" cy="240" rx="14" ry="8" fill="#5C3A1E" opacity="0.7" />
      <ellipse cx="280" cy="280" rx="10" ry="6" fill="#5C3A1E" opacity="0.6" />
      <path d="M 80 195 Q 200 185 340 200 L 340 215 Q 200 205 80 215 Z" fill="#D4B57F" opacity="0.25" />
      <rect x="195" y="138" width="10" height="22" fill="#E8DFCB" />
      <path d="M 200 138 L 198 130 L 200 124 L 202 130 Z" fill="#F2C36B" />
    </svg>
  );
}

function ShelfArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#E8DFCB" />
      <g transform="translate(80, 80)">
        <rect x="0" y="0" width="10" height="320" fill="#5C3A1E" />
        <rect x="230" y="0" width="10" height="320" fill="#5C3A1E" />
        <rect x="0" y="0" width="240" height="8" fill="#7A4A24" />
        <rect x="0" y="100" width="240" height="6" fill="#7A4A24" />
        <rect x="0" y="200" width="240" height="6" fill="#7A4A24" />
        <rect x="0" y="312" width="240" height="8" fill="#7A4A24" />
        <path d="M 60 60 Q 50 80 60 100 L 90 100 Q 100 80 90 60 Z" fill="#B5562D" />
        <rect x="56" y="55" width="38" height="6" fill="#231C16" />
        <rect x="140" y="80" width="60" height="6" fill="#4A3E32" />
        <rect x="142" y="74" width="56" height="6" fill="#A07747" />
        <rect x="138" y="68" width="62" height="6" fill="#3A2818" />
        <path d="M 50 195 Q 50 175 90 175 Q 130 175 130 195 Q 130 200 90 200 Q 50 200 50 195 Z" fill="#A07747" />
        <circle cx="180" cy="185" r="14" fill="#5C3A1E" />
        <ellipse cx="80" cy="298" rx="38" ry="3" fill="#E8DFCB" />
        <ellipse cx="80" cy="292" rx="38" ry="3" fill="#E8DFCB" />
        <rect x="140" y="280" width="80" height="8" fill="#B5562D" />
        <rect x="140" y="288" width="80" height="8" fill="#4A3E32" />
        <rect x="140" y="296" width="80" height="8" fill="#A07747" />
      </g>
    </svg>
  );
}

function DeskArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="desk-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2EBDD" />
          <stop offset="100%" stopColor="#C9BFA4" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#desk-bg)" />
      <rect x="0" y="320" width="400" height="180" fill="#D9CFB6" />
      <g transform="translate(60, 200)">
        <rect x="0" y="0" width="280" height="20" fill="#B8945F" />
        <rect x="0" y="0" width="280" height="6" fill="#D4B57F" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="0" y1={6 + i * 3} x2="280" y2={6 + i * 3} stroke="#8B6B3D" strokeWidth="0.5" opacity="0.5" />
        ))}
        <rect x="170" y="20" width="100" height="32" fill="#A07747" />
        <rect x="174" y="24" width="92" height="24" fill="#8B6B3D" />
        <circle cx="220" cy="36" r="3" fill="#231C16" />
        <path d="M 10 20 L 14 130" stroke="#231C16" strokeWidth="3" strokeLinecap="round" />
        <path d="M 270 20 L 266 130" stroke="#231C16" strokeWidth="3" strokeLinecap="round" />
      </g>
      <rect x="180" y="160" width="40" height="44" fill="#F2EBDD" />
      <rect x="180" y="160" width="40" height="6" fill="#B5562D" />
    </svg>
  );
}

function CabinetArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#2D1F12" />
      <ellipse cx="200" cy="380" rx="220" ry="60" fill="#5C3A1E" opacity="0.5" />
      <g transform="translate(70, 100)">
        <rect x="0" y="0" width="260" height="280" fill="#5C3A1E" />
        <rect x="6" y="6" width="120" height="130" fill="#7A4A24" />
        <rect x="134" y="6" width="120" height="130" fill="#7A4A24" />
        <rect x="6" y="144" width="120" height="130" fill="#7A4A24" />
        <rect x="134" y="144" width="120" height="130" fill="#7A4A24" />
        {[20, 40, 60, 80, 100].map((y, i) => (
          <line key={i} x1="10" y1={y} x2="122" y2={y} stroke="#5C3A1E" strokeWidth="0.4" opacity="0.6" />
        ))}
        <circle cx="120" cy="70" r="3" fill="#C9A157" />
        <circle cx="140" cy="70" r="3" fill="#C9A157" />
        <circle cx="120" cy="208" r="3" fill="#C9A157" />
        <circle cx="140" cy="208" r="3" fill="#C9A157" />
        <rect x="-6" y="276" width="272" height="6" fill="#3A2818" />
      </g>
    </svg>
  );
}

function BedArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill="#E8DFCB" />
      <rect width="400" height="280" fill="#E8DFCB" />
      <g transform="translate(50, 180)">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <rect
            key={i}
            x={i * 30}
            y="0"
            width="22"
            height="120"
            fill={i % 2 === 0 ? "#7A4A24" : "#5C3A1E"}
          />
        ))}
        <rect x="-10" y="0" width="320" height="6" fill="#3A2818" />
      </g>
      <rect x="40" y="300" width="320" height="50" fill="#F2EBDD" />
      <rect x="40" y="300" width="320" height="6" fill="#D9CFB6" />
      <rect x="70" y="270" width="100" height="40" rx="4" fill="#FFFFFF" opacity="0.95" />
      <rect x="180" y="270" width="100" height="40" rx="4" fill="#FFFFFF" opacity="0.95" />
      <path d="M 40 340 L 360 340 L 360 360 Q 200 376 40 360 Z" fill="#B5562D" opacity="0.85" />
      <rect x="40" y="350" width="320" height="20" fill="#5C3A1E" />
    </svg>
  );
}

function StoolArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="stool-bg" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0%" stopColor="#F2EBDD" />
          <stop offset="100%" stopColor="#C9BFA4" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#stool-bg)" />
      <g transform="translate(200, 200)">
        <ellipse cx="0" cy="0" rx="80" ry="14" fill="#7A4A24" />
        <ellipse cx="0" cy="-3" rx="80" ry="14" fill="#A07747" />
        {[18, 32, 46, 60, 72].map((r, i) => (
          <ellipse key={i} cx={-2 + i} cy={-3} rx={r} ry={r / 6} stroke="#5C3A1E" strokeWidth="0.6" fill="none" opacity={0.35} />
        ))}
        <ellipse cx="22" cy="-4" rx="6" ry="2" fill="#3A2818" opacity="0.6" />
        <path d="M -56 8 L -78 178" stroke="#5C3A1E" strokeWidth="7" strokeLinecap="round" />
        <path d="M 56 8 L 78 178" stroke="#5C3A1E" strokeWidth="7" strokeLinecap="round" />
        <path d="M 0 12 L 0 178" stroke="#7A4A24" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
        <path d="M -70 130 L 70 130" stroke="#5C3A1E" strokeWidth="3" />
      </g>
      <ellipse cx="200" cy="382" rx="100" ry="6" fill="#231C16" opacity="0.22" />
    </svg>
  );
}

function MirrorArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="mirror-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2EBDD" />
          <stop offset="100%" stopColor="#D9CFB6" />
        </linearGradient>
        <linearGradient id="mirror-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B8C5C8" />
          <stop offset="40%" stopColor="#D8DEE0" />
          <stop offset="70%" stopColor="#A8B5B8" />
          <stop offset="100%" stopColor="#90A0A4" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#mirror-bg)" />
      <g transform="translate(120, 70)">
        <path d="M 0 80 A 80 80 0 0 1 160 80 L 160 360 L 0 360 Z" fill="#5C3A1E" />
        <path d="M 14 86 A 66 66 0 0 1 146 86 L 146 346 L 14 346 Z" fill="url(#mirror-glass)" />
        <path d="M 30 100 L 60 100 L 50 200 L 30 200 Z" fill="#FFFFFF" opacity="0.18" />
        <rect x="40" y="110" width="80" height="60" fill="none" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.18" />
        <line x1="80" y1="110" x2="80" y2="170" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.18" />
        <path d="M 0 80 A 80 80 0 0 1 160 80 L 156 84 A 76 76 0 0 0 4 84 Z" fill="#A07747" opacity="0.6" />
      </g>
    </svg>
  );
}

function BenchArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="benchA-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A2818" />
          <stop offset="100%" stopColor="#1F1409" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#benchA-bg)" />
      <ellipse cx="200" cy="380" rx="220" ry="60" fill="#5C3A1E" opacity="0.5" />
      <g transform="translate(60, 220)">
        <path
          d="M 0 30 Q 20 18 60 22 Q 130 28 200 20 Q 250 14 280 22 L 282 50 Q 250 56 200 52 Q 130 56 60 54 Q 20 56 0 50 Z"
          fill="#A07747"
        />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M 8 ${30 + i * 6} Q 140 ${26 + i * 6} 274 ${32 + i * 6}`}
            stroke="#7A5A30"
            strokeWidth="0.6"
            fill="none"
            opacity="0.5"
          />
        ))}
        <ellipse cx="120" cy="40" rx="10" ry="4" fill="#3A2818" opacity="0.7" />
        <path d="M 30 56 L 80 150" stroke="#5C3A1E" strokeWidth="6" strokeLinecap="round" />
        <path d="M 80 56 L 30 150" stroke="#5C3A1E" strokeWidth="6" strokeLinecap="round" />
        <path d="M 200 56 L 250 150" stroke="#5C3A1E" strokeWidth="6" strokeLinecap="round" />
        <path d="M 250 56 L 200 150" stroke="#5C3A1E" strokeWidth="6" strokeLinecap="round" />
        <rect x="55" y="98" width="170" height="6" fill="#5C3A1E" />
      </g>
    </svg>
  );
}

function SideTableArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="side-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8DFCB" />
          <stop offset="100%" stopColor="#C9BFA4" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#side-bg)" />
      <ellipse cx="340" cy="80" rx="180" ry="100" fill="#F2C36B" opacity="0.18" />
      <g transform="translate(120, 160)">
        <ellipse cx="80" cy="0" rx="90" ry="18" fill="#5C3A1E" />
        <ellipse cx="80" cy="-4" rx="90" ry="18" fill="#7A4A24" />
        {[20, 38, 56, 72, 84].map((r, i) => (
          <ellipse key={i} cx="80" cy="-4" rx={r} ry={r / 5} stroke="#5C3A1E" strokeWidth="0.5" fill="none" opacity="0.4" />
        ))}
        <path d="M 64 14 L 76 130 L 84 130 L 96 14 Z" fill="#5C3A1E" />
        <path d="M 80 130 L 30 180" stroke="#5C3A1E" strokeWidth="8" strokeLinecap="round" />
        <path d="M 80 130 L 130 180" stroke="#5C3A1E" strokeWidth="8" strokeLinecap="round" />
        <path d="M 80 130 L 80 184" stroke="#3A2818" strokeWidth="8" strokeLinecap="round" />
        <circle cx="80" cy="14" r="4" fill="#C9A157" />
      </g>
      <ellipse cx="200" cy="350" rx="110" ry="8" fill="#231C16" opacity="0.2" />
    </svg>
  );
}

function HeroArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <WoodTone tone="walnut" id="hero-tone" />
      <ellipse cx="280" cy="180" rx="22" ry="14" fill="#3A2818" opacity="0.7" />
      <ellipse cx="280" cy="180" rx="14" ry="9" fill="#7A4A24" opacity="0.85" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M -50,${20 + i * 90} Q 150,${10 + i * 90} 250,${50 + i * 90} T 460,${30 + i * 90}`}
          stroke="#5C3A1E"
          strokeWidth="1.2"
          fill="none"
          opacity={0.32}
        />
      ))}
    </svg>
  );
}

function WorkshopArt() {
  return (
    <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
      <WoodTone tone="oak" id="workshop-tone" />
    </svg>
  );
}

// ============================================================================
// SECTIONS
// ============================================================================

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="ww-nav"
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        padding: scrolled ? "18px 56px" : "28px 56px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 50,
        // glassmorphism — kicks in once user scrolls past the top
        background: scrolled ? "rgba(242, 235, 221, 0.55)" : "transparent",
        backdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(35, 28, 22, 0.08)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 8px 32px rgba(35, 28, 22, 0.06)" : "none",
        transition:
          "background 0.5s ease, backdrop-filter 0.5s ease, padding 0.4s ease, border-color 0.5s ease, box-shadow 0.5s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="15" stroke={PALETTE.ink} strokeWidth="1.2" />
          <path d="M 8 16 Q 16 8 24 16 Q 16 24 8 16" stroke={PALETTE.ink} strokeWidth="1.2" fill="none" />
          <circle cx="16" cy="16" r="2" fill={PALETTE.ink} />
        </svg>
        <span className="ww-serif" style={{ fontSize: 19, fontWeight: 500, letterSpacing: "-0.01em" }}>
          Modish <em style={{ fontWeight: 400 }}>Crafts</em>
        </span>
      </div>
      <div style={{ display: "flex", gap: 36, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500 }}>
        <a href="#work" className="ww-link">Work</a>
        <a href="#process" className="ww-link">Process</a>
        <a href="#about" className="ww-link">Workshop</a>
        <a href="#contact" className="ww-link">Commission</a>
      </div>
    </nav>
  );
}

function Hero() {
  const [titleRef, titleIn] = useReveal();
  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "140px 56px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* tiny establishing line, top-left grid */}
      <div
        style={{
          position: "absolute",
          top: 110, left: 56,
          fontSize: 11,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: PALETTE.inkSoft,
          fontWeight: 500,
        }}
      >
        Est. 2009 — Bench №4, Northshore
      </div>

      <div
        ref={titleRef}
        className="ww-hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: 64,
          alignItems: "end",
          marginTop: 80,
          minHeight: "70vh",
        }}
      >
        <div>
          <h1
            className={`ww-serif ww-display ww-fade-up ${titleIn ? "in" : ""}`}
            style={{
              fontSize: "clamp(80px, 12vw, 184px)",
              fontWeight: 300,
              lineHeight: 0.88,
              letterSpacing: "-0.04em",
              margin: 0,
              transitionDelay: "0.1s",
            }}
          >
            Furniture
            <br />
            cut slowly,
            <br />
            <em style={{ fontWeight: 400, color: PALETTE.walnut }}>kept for life.</em>
          </h1>

          <div
            className={`ww-fade-up ${titleIn ? "in" : ""}`}
            style={{
              marginTop: 56,
              display: "flex",
              gap: 48,
              alignItems: "center",
              transitionDelay: "0.5s",
            }}
          >
            <a href="#work" className="ww-btn">
              See the work
              <span className="arrow">→</span>
            </a>
            <div style={{ fontSize: 13, color: PALETTE.inkSoft, lineHeight: 1.5, maxWidth: 240 }}>
              Heirloom pieces in solid walnut, oak and cherry — joined by hand,
              finished with hardwax oil.
            </div>
          </div>
        </div>

        {/* hero image — wood-grain backdrop with framed quote */}
        <div
          className={`ww-fade-in ${titleIn ? "in" : ""}`}
          style={{
            position: "relative",
            height: 520,
            transitionDelay: "0.3s",
          }}
        >
          <div style={{ position: "absolute", inset: 0, boxShadow: `0 30px 80px ${PALETTE.shadow}`, overflow: "hidden", borderRadius: "24px" }}>
            <img src={heroImg} alt="Hero image showcasing woodwork" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 1.2s cubic-bezier(0.2, 0.7, 0.2, 1)" }} 
              onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
            />
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 32, left: 32, right: 32,
              padding: "24px 28px",
              background: PALETTE.paper,
              borderLeft: `2px solid ${PALETTE.rust}`,
            }}
          >
            <div className="ww-serif" style={{ fontSize: 22, lineHeight: 1.3, fontStyle: "italic", fontWeight: 400 }}>
              "A board doesn't lie. You either know how to read it, or you don't."
            </div>
            <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 14, color: PALETTE.inkSoft }}>
              Eitan Marsh — Founder
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div
        style={{
          position: "absolute",
          bottom: 32, left: "50%", transform: "translateX(-50%)",
          fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase",
          color: PALETTE.inkSoft,
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        }}
      >
        Scroll
        <div style={{ width: 1, height: 32, background: PALETTE.inkSoft, opacity: 0.4 }} />
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Walnut", "·", "White Oak", "·", "Cherry", "·", "Ash", "·", "Maple", "·", "Sapele", "·", "Douglas Fir", "·"];
  const all = [...items, ...items, ...items, ...items];
  return (
    <div
      style={{
        borderTop: `1px solid ${PALETTE.ink}`,
        borderBottom: `1px solid ${PALETTE.ink}`,
        padding: "22px 0",
        overflow: "hidden",
        background: PALETTE.paperDeep,
      }}
    >
      <div className="ww-marquee">
        {all.map((w, i) => (
          <span
            key={i}
            className="ww-serif"
            style={{
              fontSize: 28,
              fontWeight: 400,
              fontStyle: i % 2 === 0 ? "italic" : "normal",
              color: i % 2 === 0 ? PALETTE.walnut : PALETTE.ink,
              letterSpacing: "-0.01em",
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

function Pieces() {
  const pieces = [
    {
      n: "01",
      name: "Sown Lounge",
      tag: "Solid walnut · Oil finish",
      year: "2025",
      category: "Seating",
      desc: "A reading chair with a curved crest rail steam-bent over three days.",
      img: img1,
      feature: true,
    },
    {
      n: "02",
      name: "Tideline Table",
      tag: "Live-edge oak · Resin inlay",
      year: "2024",
      category: "Tables",
      desc: "Dining piece for eight, milled from a single windfall oak in our county.",
      img: img2,
    },
    {
      n: "03",
      name: "Quiet Library",
      tag: "Cherry · Hand-cut dovetails",
      year: "2025",
      category: "Casework",
      desc: "Wall-mounted shelving with through-tenons and a beeswax finish.",
      img: img3,
    },
    {
      n: "04",
      name: "Margin Desk",
      tag: "White oak · Hairpin steel",
      year: "2024",
      category: "Tables",
      desc: "A writing desk with a single dovetailed drawer and tapered hairpin legs.",
      img: img4,
    },
    {
      n: "05",
      name: "Vespers Cabinet",
      tag: "Walnut · Brass pulls",
      year: "2025",
      category: "Casework",
      desc: "Four-door cabinet with hand-fit panel doors and turned brass hardware.",
      img: img5,
      feature: true,
    },
    {
      n: "06",
      name: "Slatback Bed",
      tag: "Quartersawn oak · Wedged tenons",
      year: "2025",
      category: "Beds",
      desc: "King-size frame with a vertical slat headboard, joined entirely without screws.",
      img: img6,
    },
    {
      n: "07",
      name: "Three-Leg Stool",
      tag: "Solid cherry · Turned legs",
      year: "2024",
      category: "Seating",
      desc: "A turned-leg stool with a hand-shaped saddle seat. Stacks. Doesn't wobble.",
      img: img7,
    },
    {
      n: "08",
      name: "Quill Mirror",
      tag: "Walnut · Antique glass",
      year: "2025",
      category: "Objects",
      desc: "Arched wall mirror with a steam-bent walnut frame and reclaimed mercury glass.",
      img: img8,
      feature: true,
    },
    {
      n: "09",
      name: "Hearth Bench",
      tag: "Live-edge ash · Cross legs",
      year: "2024",
      category: "Seating",
      desc: "An entryway bench with a single live-edge slab and through-wedged cross legs.",
      img: img9,
    },
    {
      n: "10",
      name: "Pedestal Side",
      tag: "Walnut · Brass detail",
      year: "2025",
      category: "Tables",
      desc: "A turned-pedestal side table with a hand-cut tripod base and a single brass cap.",
      img: img10,
    },
  ];

  const categories = ["All", "Seating", "Tables", "Casework", "Beds", "Objects"];
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? pieces : pieces.filter((p) => p.category === active);

  return (
    <section id="work" className="ww-section" style={{ padding: "140px 56px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: PALETTE.rust, marginBottom: 16 }}>
            ¶ 01 — Selected Work
          </div>
          <h2
            className="ww-serif ww-section-title"
            style={{
              fontSize: "clamp(64px, 8vw, 120px)",
              fontWeight: 300,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              margin: 0,
              maxWidth: 900,
            }}
          >
            Ten pieces from <em style={{ fontWeight: 400 }}>this season's bench.</em>
          </h2>
        </div>
        <a href="#" className="ww-link" style={{ fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", whiteSpace: "nowrap", paddingBottom: 8 }}>
          Full archive →
        </a>
      </div>

      {/* category filter */}
      <div
        className="ww-filter-row"
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 64,
          paddingBottom: 24,
          borderBottom: `1px solid ${PALETTE.ink}`,
        }}
      >
        {categories.map((c) => {
          const isActive = active === c;
          return (
            <button
              key={c}
              onClick={() => setActive(c)}
              style={{
                padding: "10px 20px",
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 500,
                background: isActive ? PALETTE.ink : "transparent",
                color: isActive ? PALETTE.paper : PALETTE.ink,
                border: `1px solid ${PALETTE.ink}`,
                cursor: "pointer",
                transition: "all .35s ease",
              }}
            >
              {c}
            </button>
          );
        })}
        <div style={{ marginLeft: "auto", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: PALETTE.inkSoft, alignSelf: "center" }}>
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
        </div>
      </div>

      <div
        className="ww-pieces-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 32,
        }}
      >
        {filtered.map((p, i) => (
          <PieceCard key={p.n} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

function PieceCard({ p, i }) {
  const [r, isIn] = useReveal();
  const span = p.feature ? 4 : 2;
  return (
    <article
      ref={r}
      className={`ww-piece-card ww-fade-up ${isIn ? "in" : ""}`}
      style={{
        gridColumn: `span ${span}`,
        transitionDelay: `${i * 0.1}s`,
      }}
    >
      <div
        style={{
          position: "relative",
          aspectRatio: p.feature ? "16 / 11" : "4 / 5",
          overflow: "hidden",
          background: PALETTE.paperDeep,
          marginBottom: 24,
          borderRadius: "16px",
          boxShadow: `0 12px 32px ${PALETTE.shadow}`,
        }}
      >
        <div className="ww-piece-img" style={{ width: "100%", height: "100%", transition: "all 0.8s cubic-bezier(0.2, 0.7, 0.2, 1)" }}>
          {p.img ? <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : p.art}
        </div>
        <div
          style={{
            position: "absolute",
            top: 18, left: 18,
            fontSize: 11, letterSpacing: "0.22em",
            color: PALETTE.paper,
            background: "rgba(35,28,22,0.8)",
            padding: "6px 10px",
          }}
        >
          {p.n} / {p.year}
        </div>
        <div
          style={{
            position: "absolute",
            top: 18, right: 18,
            fontSize: 10, letterSpacing: "0.22em",
            color: PALETTE.ink,
            background: PALETTE.paper,
            padding: "6px 10px",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          {p.category}
        </div>
        {p.feature && (
          <div
            style={{
              position: "absolute",
              bottom: 18, left: 18,
              fontSize: 10, letterSpacing: "0.22em",
              color: PALETTE.paper,
              background: PALETTE.rust,
              padding: "6px 10px",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            ★ Featured
          </div>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <h3 className="ww-serif" style={{ fontSize: p.feature ? 36 : 26, fontWeight: 500, margin: 0, letterSpacing: "-0.01em" }}>
          {p.name}
        </h3>
        <a href="#" className="ww-link" style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" }}>
          View →
        </a>
      </div>
      <div style={{ fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: PALETTE.inkSoft, marginBottom: 14 }}>
        {p.tag}
      </div>
      <p style={{ fontSize: p.feature ? 17 : 15, lineHeight: 1.6, color: PALETTE.inkSoft, margin: 0, maxWidth: p.feature ? 520 : 360 }}>
        {p.desc}
      </p>
    </article>
  );
}

function Process() {
  const steps = [
    {
      n: "I",
      title: "The conversation",
      body:
        "Every commission begins around a kitchen table. We talk about how the piece will live — who sits in it, what it holds, how morning light hits the room. No briefs, no mood boards.",
    },
    {
      n: "II",
      title: "The board",
      body:
        "We source from one mill, three woodlots, and the occasional storm-fall. The wood is chosen before the design is finished. The grain often decides the form.",
    },
    {
      n: "III",
      title: "The bench",
      body:
        "Joints are cut by hand wherever practical — through-tenons, dovetails, bridle joints. Machines do the rough work. The fitting is human.",
    },
    {
      n: "IV",
      title: "The finish",
      body:
        "Sanded through 220, raised, sanded again, oiled in three thin coats over two weeks. Delivered, installed, and revisited a year later.",
    },
  ];
  return (
    <section id="process" style={{ padding: "140px 56px", background: PALETTE.ink, color: PALETTE.paper, position: "relative", overflow: "hidden" }}>
      {/* faint grain on dark */}
      <div
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.4'/></svg>\")",
          opacity: 0.08,
        }}
      />
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: PALETTE.oak, marginBottom: 16 }}>
          ¶ 02 — How we build
        </div>
        <h2
          className="ww-serif ww-section-title"
          style={{
            fontSize: "clamp(64px, 8vw, 120px)",
            fontWeight: 300,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            margin: "0 0 100px",
            maxWidth: 1100,
          }}
        >
          Four stages, <em style={{ fontWeight: 400, color: PALETTE.oak }}>roughly</em> twelve weeks.
        </h2>

        <div className="ww-process-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 48 }}>
          {steps.map((s, i) => (
            <ProcessStep key={s.n} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ s, i }) {
  const [r, isIn] = useReveal();
  return (
    <div ref={r} className={`ww-fade-up ${isIn ? "in" : ""}`} style={{ transitionDelay: `${i * 0.12}s` }}>
      <div
        className="ww-serif"
        style={{
          fontSize: 56,
          fontWeight: 300,
          color: PALETTE.rust,
          marginBottom: 24,
          fontStyle: "italic",
          lineHeight: 1,
        }}
      >
        {s.n}
      </div>
      <div style={{ width: 40, height: 1, background: PALETTE.oak, marginBottom: 24 }} />
      <h3 className="ww-serif" style={{ fontSize: 26, fontWeight: 500, margin: "0 0 16px", letterSpacing: "-0.01em" }}>
        {s.title}
      </h3>
      <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(242,235,221,0.7)", margin: 0 }}>
        {s.body}
      </p>
    </div>
  );
}

function About() {
  const [r1, in1] = useReveal();
  const [r2, in2] = useReveal();
  return (
    <section id="about" style={{ padding: "140px 56px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: 80,
          alignItems: "center",
        }}
        className="ww-hero-grid"
      >
        <div ref={r1} className={`ww-fade-in ${in1 ? "in" : ""}`} style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden", borderRadius: "20px", boxShadow: `0 20px 48px ${PALETTE.shadow}` }}>
          <WorkshopArt />
          <div
            style={{
              position: "absolute",
              top: -16, right: -16,
              padding: "10px 14px",
              background: PALETTE.rust,
              color: PALETTE.paper,
              fontSize: 11,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            Workshop №4
          </div>
        </div>

        <div ref={r2} className={`ww-fade-up ${in2 ? "in" : ""}`}>
          <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: PALETTE.rust, marginBottom: 16 }}>
            ¶ 03 — The Workshop
          </div>
          <h2 className="ww-serif" style={{ fontSize: "clamp(48px, 5.5vw, 76px)", fontWeight: 300, lineHeight: 1.02, letterSpacing: "-0.025em", margin: 0 }}>
            We're three people, <em style={{ fontWeight: 400, color: PALETTE.walnut }}>two dogs,</em> and a 1962 bandsaw named Dorothy.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: PALETTE.inkSoft, marginTop: 40, maxWidth: 540 }}>
            Modish Crafts began in a converted dairy barn in 2009. We take on roughly
            sixteen commissions a year — never more. The waitlist is part of the process,
            not a marketing flourish.
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: PALETTE.inkSoft, marginTop: 24, maxWidth: 540 }}>
            We don't ship flat-pack. Every piece leaves on a truck, with us.
          </p>

          <div style={{ marginTop: 56, display: "flex", gap: 56, flexWrap: "wrap" }}>
            <div>
              <div className="ww-serif" style={{ fontSize: 48, fontWeight: 400, lineHeight: 1, color: PALETTE.walnut }}>
                17
              </div>
              <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 8, color: PALETTE.inkSoft }}>
                Years at the bench
              </div>
            </div>
            <div>
              <div className="ww-serif" style={{ fontSize: 48, fontWeight: 400, lineHeight: 1, color: PALETTE.walnut }}>
                ~16
              </div>
              <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 8, color: PALETTE.inkSoft }}>
                Pieces per year
              </div>
            </div>
            <div>
              <div className="ww-serif" style={{ fontSize: 48, fontWeight: 400, lineHeight: 1, color: PALETTE.walnut }}>
                3
              </div>
              <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 8, color: PALETTE.inkSoft }}>
                Hands on every joint
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      q: "It's the only piece in our house I'd run back for. Fifteen years on, the patina is the best part.",
      who: "Marin Adler",
      where: "Private commission, 2010",
    },
    {
      q: "We waited eleven months. We'd wait again. Worth every quiet week.",
      who: "Jules &amp; Robin Hatcher",
      where: "Dining set, 2023",
    },
    {
      q: "They told me the wood would move. They were right. The joinery has handled it without complaint.",
      who: "K. Okafor",
      where: "Library wall, 2021",
    },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % quotes.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <section style={{ padding: "120px 56px", background: PALETTE.paperDeep, borderTop: `1px solid ${PALETTE.ink}`, borderBottom: `1px solid ${PALETTE.ink}` }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: PALETTE.rust, marginBottom: 32 }}>
          ¶ 04 — From the people who keep them
        </div>
        <div style={{ position: "relative", minHeight: 200 }}>
          {quotes.map((qq, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                opacity: idx === i ? 1 : 0,
                transition: "opacity 1.2s ease",
                pointerEvents: idx === i ? "auto" : "none",
              }}
            >
              <div className="ww-serif" style={{ fontSize: "clamp(28px, 3.4vw, 44px)", fontWeight: 300, lineHeight: 1.3, fontStyle: "italic", letterSpacing: "-0.015em" }}>
                "{qq.q}"
              </div>
              <div style={{ marginTop: 32, fontSize: 13, letterSpacing: "0.16em", textTransform: "uppercase", color: PALETTE.inkSoft }}>
                <span dangerouslySetInnerHTML={{ __html: qq.who }} /> · <span style={{ color: PALETTE.walnut }}>{qq.where}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 60, display: "flex", justifyContent: "center", gap: 12 }}>
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Quote ${i + 1}`}
              style={{
                width: idx === i ? 32 : 8,
                height: 8,
                borderRadius: 4,
                background: idx === i ? PALETTE.walnut : PALETTE.ink,
                opacity: idx === i ? 1 : 0.25,
                border: "none",
                cursor: "pointer",
                transition: "all .5s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", piece: "", note: "" });
  const [sent, setSent] = useState(false);
  const submit = () => {
    if (!form.name || !form.email) return;
    setSent(true);
  };
  return (
    <section id="contact" style={{ padding: "140px 56px", position: "relative" }}>
      <div className="ww-footer-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: PALETTE.rust, marginBottom: 16 }}>
            ¶ 05 — Commission a piece
          </div>
          <h2 className="ww-serif ww-section-title" style={{ fontSize: "clamp(64px, 8vw, 120px)", fontWeight: 300, lineHeight: 0.95, letterSpacing: "-0.03em", margin: 0 }}>
            Tell us about <em style={{ fontWeight: 400, color: PALETTE.walnut }}>the room.</em>
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: PALETTE.inkSoft, marginTop: 32, maxWidth: 480 }}>
            We're currently booking for late autumn. Send a few sentences about what you have in mind —
            no measurements needed yet. We'll write back within the week.
          </p>
          <div style={{ marginTop: 48, fontSize: 14, lineHeight: 2, color: PALETTE.inkSoft }}>
            <div><strong style={{ color: PALETTE.ink }}>Workshop visits</strong> — by appointment, Saturdays</div>
            <div><strong style={{ color: PALETTE.ink }}>Email</strong> — bench@modishcrafts.co</div>
            <div><strong style={{ color: PALETTE.ink }}>Phone</strong> — (207) 555 — 0418</div>
          </div>
        </div>

        <div style={{ background: PALETTE.paperDeep, padding: 48, position: "relative" }}>
          <div style={{ position: "absolute", top: -1, left: -1, width: 24, height: 24, borderTop: `2px solid ${PALETTE.walnut}`, borderLeft: `2px solid ${PALETTE.walnut}` }} />
          <div style={{ position: "absolute", bottom: -1, right: -1, width: 24, height: 24, borderBottom: `2px solid ${PALETTE.walnut}`, borderRight: `2px solid ${PALETTE.walnut}` }} />

          {!sent ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {[
                { k: "name", label: "Your name", type: "text" },
                { k: "email", label: "Email", type: "email" },
                { k: "piece", label: "Kind of piece (table, chair, …)", type: "text" },
              ].map((f) => (
                <div key={f.k}>
                  <label style={{ display: "block", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: PALETTE.inkSoft, marginBottom: 10 }}>
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    value={form[f.k]}
                    onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "12px 0",
                      background: "transparent",
                      border: "none",
                      borderBottom: `1px solid ${PALETTE.ink}`,
                      fontFamily: "'Inter Tight', sans-serif",
                      fontSize: 16,
                      color: PALETTE.ink,
                      outline: "none",
                    }}
                  />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: PALETTE.inkSoft, marginBottom: 10 }}>
                  A few words about the room
                </label>
                <textarea
                  rows={4}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "12px 0",
                    background: "transparent",
                    border: "none",
                    borderBottom: `1px solid ${PALETTE.ink}`,
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: 16,
                    color: PALETTE.ink,
                    outline: "none",
                    resize: "none",
                  }}
                />
              </div>
              <button onClick={submit} className="ww-btn" style={{ alignSelf: "flex-start", marginTop: 16 }}>
                Send the note
                <span className="arrow">→</span>
              </button>
            </div>
          ) : (
            <div style={{ minHeight: 320, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div className="ww-serif" style={{ fontSize: 36, fontWeight: 400, lineHeight: 1.2, fontStyle: "italic", color: PALETTE.walnut }}>
                Note received.
              </div>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: PALETTE.inkSoft, marginTop: 20 }}>
                We'll write back within the week, usually after Saturday's bench session.
                In the meantime, the kettle's on.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Provenance() {
  // bench-status — each piece gets a unique inline-SVG wood-tone backdrop
  const bench = [
    {
      piece: "Walnut sideboard",
      stage: "Carcass glue-up",
      week: "Week 6 of 11",
      tone: "walnut",
    },
    {
      piece: "Oak rocking chair",
      stage: "Steam-bending",
      week: "Week 3 of 9",
      tone: "oak",
    },
    {
      piece: "Cherry trestle table",
      stage: "Selecting boards",
      week: "Week 1 of 14",
      tone: "cherry",
    },
    {
      piece: "Ash bookcase",
      stage: "Final oil coat",
      week: "Week 10 of 10",
      tone: "ash",
    },
  ];

  return (
    <section style={{ background: PALETTE.ink, color: PALETTE.paper, position: "relative", overflow: "hidden" }}>
      {/* faint grain texture */}
      <div
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.4'/></svg>\")",
          opacity: 0.07,
        }}
      />

      {/* on the bench right now */}
      <div style={{ padding: "100px 56px 60px", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 24 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: PALETTE.oak, marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#7FB069", boxShadow: "0 0 8px #7FB069", animation: "ww-pulse 2s ease-in-out infinite" }} />
              ¶ 06 — On the bench, live
            </div>
            <h2 className="ww-serif ww-section-title" style={{ fontSize: "clamp(48px, 6vw, 88px)", fontWeight: 300, lineHeight: 1, letterSpacing: "-0.025em", margin: 0 }}>
              Currently in <em style={{ fontWeight: 400, color: PALETTE.oak }}>the workshop.</em>
            </h2>
          </div>
          <div style={{ fontSize: 13, color: "rgba(242,235,221,0.55)", maxWidth: 320, lineHeight: 1.6 }}>
            Updated weekly. Hover any piece for the maker's notes from this week's bench session.
          </div>
        </div>
        <div className="ww-bench-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {bench.map((b, i) => (
            <div
              key={i}
              style={{
                position: "relative",
                aspectRatio: "1 / 1",
                overflow: "hidden",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                const overlay = e.currentTarget.querySelector(".ww-bench-overlay");
                if (overlay) overlay.style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                const overlay = e.currentTarget.querySelector(".ww-bench-overlay");
                if (overlay) overlay.style.opacity = "0";
              }}
            >
              <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", display: "block" }} preserveAspectRatio="xMidYMid slice">
                <WoodTone tone={b.tone} id={`bench-${i}`} />
              </svg>
              <div
                style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "16px 18px",
                  background: "linear-gradient(transparent, rgba(35,28,22,0.92))",
                  color: PALETTE.paper,
                }}
              >
                <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: PALETTE.oak, marginBottom: 6 }}>
                  {b.week}
                </div>
                <div className="ww-serif" style={{ fontSize: 18, fontWeight: 500, lineHeight: 1.2 }}>
                  {b.piece}
                </div>
              </div>
              <div
                className="ww-bench-overlay"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(35,28,22,0.88)",
                  color: PALETTE.paper,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  padding: 24,
                  opacity: 0,
                  transition: "opacity .35s ease",
                  pointerEvents: "none",
                }}
              >
                <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: PALETTE.oak, marginBottom: 12 }}>
                  This week
                </div>
                <div className="ww-serif" style={{ fontSize: 24, fontStyle: "italic", fontWeight: 400, lineHeight: 1.3 }}>
                  {b.stage}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* press band */}
      <div
        style={{
          padding: "44px 56px",
          borderTop: "1px solid rgba(242,235,221,0.12)",
          borderBottom: "1px solid rgba(242,235,221,0.12)",
          display: "flex",
          alignItems: "center",
          gap: 56,
          flexWrap: "wrap",
        }}
      >
        <div style={{ fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase", color: PALETTE.oak, fontWeight: 500, whiteSpace: "nowrap" }}>
          As seen in —
        </div>
        <div style={{ display: "flex", gap: 56, flexWrap: "wrap", alignItems: "center", flex: 1 }}>
          {[
            { name: "Architectural Digest", style: { fontFamily: "'Fraunces', serif", fontStyle: "italic", letterSpacing: "0.04em" } },
            { name: "Dwell", style: { fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" } },
            { name: "Fine Woodworking", style: { fontFamily: "'Fraunces', serif", fontWeight: 500, letterSpacing: "-0.01em" } },
            { name: "Kinfolk", style: { fontFamily: "'Fraunces', serif", fontWeight: 300, letterSpacing: "0.32em", textTransform: "uppercase" } },
            { name: "MONOCLE", style: { fontFamily: "'Inter Tight', sans-serif", fontWeight: 700, letterSpacing: "0.08em" } },
            { name: "Cabin Living", style: { fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 400 } },
          ].map((p) => (
            <div
              key={p.name}
              style={{
                fontSize: 18,
                color: "rgba(242,235,221,0.55)",
                transition: "color .35s ease",
                cursor: "default",
                ...p.style,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = PALETTE.paper)}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(242,235,221,0.55)")}
            >
              {p.name}
            </div>
          ))}
        </div>
      </div>

      {/* awards / certifications strip */}
      <div
        className="ww-awards-row"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          padding: "44px 56px",
          borderBottom: "1px solid rgba(242,235,221,0.12)",
          position: "relative",
        }}
      >
        {[
          { label: "FSC-Certified Lumber", sub: "Sustainably sourced", icon: "leaf" },
          { label: "Maine Crafts Guild", sub: "Member since 2011", icon: "circle" },
          { label: "Heirloom Guarantee", sub: "Lifetime structural", icon: "shield" },
          { label: "Niche Award 2024", sub: "Studio Furniture, Honors", icon: "star" },
        ].map((a, i) => (
          <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div
              style={{
                width: 44, height: 44,
                border: `1px solid ${PALETTE.oak}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
                color: PALETTE.oak,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                {a.icon === "leaf" && <path d="M 4 20 Q 4 4 20 4 Q 20 20 4 20 Z M 4 20 L 14 10" />}
                {a.icon === "circle" && (
                  <>
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="4" />
                  </>
                )}
                {a.icon === "shield" && <path d="M 12 3 L 20 6 V 12 Q 20 18 12 22 Q 4 18 4 12 V 6 Z M 8 12 L 11 15 L 16 9" />}
                {a.icon === "star" && <path d="M 12 3 L 14.5 9 L 21 9.5 L 16 13.5 L 17.5 20 L 12 16.5 L 6.5 20 L 8 13.5 L 3 9.5 L 9.5 9 Z" />}
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 13, color: PALETTE.paper, fontWeight: 500, lineHeight: 1.3, marginBottom: 4 }}>
                {a.label}
              </div>
              <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(242,235,221,0.5)" }}>
                {a.sub}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* trust / shipping / payment row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 32,
          padding: "30px 56px",
          fontSize: 11,
          color: "rgba(242,235,221,0.55)",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="6" width="20" height="14" rx="1" />
            <path d="M 2 10 H 22" />
            <path d="M 6 16 H 10" />
          </svg>
          Secure checkout · Stripe
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M 2 8 L 12 4 L 22 8 V 16 L 12 20 L 2 16 Z" />
            <path d="M 12 4 V 20" />
            <path d="M 2 8 L 12 12 L 22 8" />
          </svg>
          White-glove delivery · US &amp; Canada
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="9" />
            <path d="M 12 7 V 13 L 16 15" />
          </svg>
          30-day return on stock pieces
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M 12 2 L 14 8 L 20 8 L 15 12 L 17 18 L 12 14 L 7 18 L 9 12 L 4 8 L 10 8 Z" />
          </svg>
          Lifetime joinery warranty
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const subscribe = () => {
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
  };

  return (
    <footer
      style={{
        background: PALETTE.paperDeep,
        color: PALETTE.ink,
        padding: "72px 56px 32px",
        borderTop: `1px solid ${PALETTE.ink}`,
      }}
    >
      {/* main grid: brand + 3 link cols + newsletter */}
      <div
        className="ww-footer-cols"
        style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr 1fr 1fr 1.4fr",
          gap: 56,
          paddingBottom: 56,
          borderBottom: `1px solid rgba(35,28,22,0.15)`,
        }}
      >
        {/* brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="15" stroke={PALETTE.ink} strokeWidth="1.2" />
              <path d="M 8 16 Q 16 8 24 16 Q 16 24 8 16" stroke={PALETTE.ink} strokeWidth="1.2" fill="none" />
              <circle cx="16" cy="16" r="2" fill={PALETTE.ink} />
            </svg>
            <span className="ww-serif" style={{ fontSize: 20, fontWeight: 500, letterSpacing: "-0.01em" }}>
              Modish <em style={{ fontWeight: 400 }}>Crafts</em>
            </span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: PALETTE.inkSoft, maxWidth: 320, margin: 0 }}>
            A small workshop building heirloom furniture by hand, one commission at a time, since 2009.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
            {[
              { label: "Instagram", icon: "M 8 0 H 16 A 8 8 0 0 1 24 8 V 16 A 8 8 0 0 1 16 24 H 8 A 8 8 0 0 1 0 16 V 8 A 8 8 0 0 1 8 0 Z M 12 6 A 6 6 0 1 0 12 18 A 6 6 0 0 0 12 6 Z M 19 4 A 1.2 1.2 0 1 0 19 6.4 A 1.2 1.2 0 0 0 19 4 Z M 12 9 A 3 3 0 1 1 12 15 A 3 3 0 0 1 12 9 Z" },
              { label: "Pinterest", icon: "M 12 0 A 12 12 0 1 0 12 24 A 12 12 0 0 0 12 0 Z M 12 4 A 8 8 0 0 1 14 19.6 L 14.2 18 A 5.5 5.5 0 1 0 9 14 L 11 13 A 3 3 0 1 1 13 16 L 11 23 L 9 22 L 11 14 A 8 8 0 0 1 12 4 Z" },
              { label: "Vimeo", icon: "M 2 6 L 6 6 L 8 14 L 12 6 L 16 8 L 12 18 L 8 18 Z M 18 4 L 22 4 L 22 8 L 20 8 Z" },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                style={{
                  width: 36, height: 36,
                  border: `1px solid rgba(35,28,22,0.25)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all .35s ease",
                  color: PALETTE.ink,
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = PALETTE.walnut;
                  e.currentTarget.style.background = "rgba(92,58,30,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(35,28,22,0.25)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* link columns */}
        {[
          { title: "Work", links: ["Selected Pieces", "Full Archive", "Commissions", "Restorations"] },
          { title: "Workshop", links: ["Our Story", "Materials", "Visit Us", "Apprenticeships"] },
          { title: "Care", links: ["Wood Care Guide", "Repairs", "Warranty", "FAQ"] },
        ].map((col) => (
          <div key={col.title}>
            <div className="ww-serif" style={{ fontSize: 14, fontWeight: 500, marginBottom: 18, color: PALETTE.walnut, fontStyle: "italic" }}>
              {col.title}
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {col.links.map((l) => (
                <li key={l} style={{ marginBottom: 10 }}>
                  <a
                    href="#"
                    style={{ fontSize: 13, color: PALETTE.inkSoft, textDecoration: "none", transition: "color .3s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = PALETTE.ink)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = PALETTE.inkSoft)}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* contact + newsletter */}
        <div>
          <div className="ww-serif" style={{ fontSize: 14, fontWeight: 500, marginBottom: 18, color: PALETTE.walnut, fontStyle: "italic" }}>
            Find us
          </div>
          <div style={{ fontSize: 13, color: PALETTE.inkSoft, lineHeight: 1.7, marginBottom: 16 }}>
            17 Mill Brook Road<br />
            Northshore, ME 04046<br />
            <a href="mailto:bench@modishcrafts.co" style={{ color: PALETTE.ink, textDecoration: "none", borderBottom: `1px solid rgba(35,28,22,0.3)` }}>
              bench@modishcrafts.co
            </a>
          </div>
          {!subscribed ? (
            <div style={{ display: "flex", borderBottom: `1px solid ${PALETTE.ink}`, paddingBottom: 4, marginTop: 20 }}>
              <input
                type="email"
                placeholder="Field notes — your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") subscribe(); }}
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  color: PALETTE.ink,
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: 13,
                  padding: "8px 0",
                  outline: "none",
                }}
              />
              <button
                onClick={subscribe}
                aria-label="Subscribe"
                style={{
                  background: "transparent",
                  border: "none",
                  color: PALETTE.ink,
                  fontSize: 16,
                  cursor: "pointer",
                  padding: "8px 0 8px 12px",
                }}
              >
                →
              </button>
            </div>
          ) : (
            <div className="ww-serif" style={{ fontSize: 14, fontStyle: "italic", color: PALETTE.walnut, marginTop: 20 }}>
              Welcome aboard. Next letter goes out in spring.
            </div>
          )}
          <div style={{ fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: PALETTE.inkSoft, marginTop: 10, opacity: 0.7 }}>
            Four letters a year. Unsubscribe with one click.
          </div>
        </div>
      </div>

      {/* legal bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 20,
          paddingTop: 28,
          fontSize: 12,
          color: PALETTE.inkSoft,
        }}
      >
        <div>© 2026 Modish Crafts — Built in Maine.</div>
        <div style={{ display: "flex", gap: 24 }}>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Terms</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Shipping</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Accessibility</a>
        </div>
        <div style={{ fontStyle: "italic" }}>Measured twice, cut once.</div>
      </div>
    </footer>
  );
}

function InstagramFeed() {
  const [r, inView] = useReveal();
  const images = [post1, post2, post3, post4, post5];
  
  return (
    <section id="instagram" style={{ padding: "140px 56px", background: PALETTE.paperDeep }}>
      <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: PALETTE.rust, marginBottom: 16 }}>
        ¶ 04 — On the Bench
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56 }}>
        <h2 className="ww-serif ww-section-title"
          style={{
            fontSize: "clamp(48px, 6vw, 96px)",
            fontWeight: 300,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            margin: 0,
            maxWidth: 800,
          }}
        >
          Latest from the <em style={{ fontWeight: 400, color: PALETTE.walnut }}>workshop.</em>
        </h2>
        <a href="https://www.instagram.com/modish__crafts/" target="_blank" rel="noopener noreferrer" className="ww-link" style={{ fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", whiteSpace: "nowrap", paddingBottom: 8 }}>
          Follow us →
        </a>
      </div>

      <div ref={r} className={`ww-fade-up ${inView ? "in" : ""}`} style={{ display: "flex", gap: 24, overflowX: "auto", paddingBottom: 24, scrollbarWidth: "none" }}>
        {images.map((src, i) => (
          <div key={i} style={{ flex: "0 0 auto", width: "clamp(260px, 25vw, 400px)", aspectRatio: "4/5", overflow: "hidden", position: "relative", background: PALETTE.paper, borderRadius: "12px", boxShadow: `0 8px 24px ${PALETTE.shadow}` }}>
             <img src={src} alt="Recent woodwork" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1)" }}
               onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.06)"}
               onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
             />
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================================================
// ROOT
// ============================================================================

export default function WoodworkSite() {
  useBaseStyles();
  return (
    <div className="ww-paper-grain" style={{ minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <Marquee />
      <Pieces />
      <Process />
      <About />
      <InstagramFeed />
      <Testimonials />
      <Provenance />
      <Contact />
      <Footer />
    </div>
  );
}
