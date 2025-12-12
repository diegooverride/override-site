// src/components/ThemePicker.jsx
"use client";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

/* helpers */
const isWhiteish = (hex) => /^#?(fff(f)?|ffffff)$/i.test(hex);
const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map(x => x + x).join("") : h;
  const n = parseInt(v, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
};
const luminance = (hex) => {
  const { r, g, b } = hexToRgb(hex);
  return (0.2126*r + 0.7152*g + 0.0722*b) / 255;
};
const pillColors = (bgHex) => {
  const isLight = luminance(bgHex) > 0.6;
  return {
    bg: isLight ? "rgba(255,255,255,.78)" : "rgba(0,0,0,.48)",
    fg: isLight ? "#12161c" : "#f2f4f8",
    border: isLight ? "rgba(0,0,0,.06)" : "rgba(255,255,255,.12)",
  };
};

/* paletas (mesmas keys do globals.css) */
const PRESETS = [
  { key: "midnight",    name: "Midnight (preto/roxo)",   dark: true,  bg: "#0a0a0c", accent: "#8b5cf6" },
  { key: "navy-coral",  name: "Navy / Coral",            dark: true,  bg: "#192b3f", accent: "#ff6b4a" },
  { key: "orange-ink",  name: "Laranja / Ink",           dark: false, bg: "#ff8000", accent: "#0f0f12" },
  { key: "pink-snow",   name: "Pink / Snow",             dark: false, bg: "#ffffff", accent: "#ce45ff" },
  { key: "sapphire",    name: "Safira / Branco",         dark: false, bg: "#ffffff", accent: "#5c8de4" },
  { key: "carbon-neon", name: "Carbon / Neon Orange",    dark: true,  bg: "#08080a", accent: "#ff7340" },
  { key: "hot-candy",   name: "Hot Candy",               dark: false, bg: "#ea2b5d", accent: "#ffd84d" },
  { key: "lilac-void",  name: "Lilac Void",              dark: true,  bg: "#120e1c", accent: "#b090ff" },
  { key: "cobalt-ice",  name: "Cobalt Ice",              dark: false, bg: "#e6f0ff", accent: "#3077ff" },
];

const updateFavicon = () => {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const accent = styles.getPropertyValue("--accent").trim() || "64 137 227";
  const text = styles.getPropertyValue("--text").trim() || "255 255 255";

  const canvas = document.createElement("canvas");
  const size = 64;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const center = { x: size / 2, y: size / 2 - 2 };
  const nodes = [
    { x: center.x + 18, y: center.y - 18, r: 6.5 },
    { x: center.x - 14, y: center.y - 14, r: 6.5 },
    { x: center.x - 20, y: center.y + 6, r: 6.5 },
    { x: center.x, y: center.y + 22, r: 7.5 },
  ];

  ctx.lineCap = "round";
  ctx.strokeStyle = `rgb(${accent})`;
  ctx.lineWidth = 6;
  nodes.forEach((n) => {
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(n.x, n.y);
    ctx.stroke();
  });

  ctx.fillStyle = `rgb(${accent})`;
  nodes.forEach((n) => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.beginPath();
  ctx.lineWidth = 7;
  ctx.strokeStyle = `rgb(${accent})`;
  ctx.fillStyle = `rgb(${text})`;
  ctx.arc(center.x, center.y, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const href = canvas.toDataURL("image/png");
  let link = document.querySelector("link[rel='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

export default function ThemePicker() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("midnight");

  useEffect(() => {
    const saved = localStorage.getItem("theme-palette") || "midnight";
    applyTheme(saved);
  }, []);

  function applyTheme(key) {
    const preset = PRESETS.find(p => p.key === key) || PRESETS[0];
    setTheme(preset.key);
    const root = document.documentElement;
    root.setAttribute("data-theme", preset.key);
    root.classList.toggle("dark", !!preset.dark);
    localStorage.setItem("theme-palette", preset.key);
    requestAnimationFrame(updateFavicon);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="btn-ghost-accent"
        aria-expanded={open}
      >
        Tema
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
            className="absolute right-0 z-50 mt-2 w-[360px] rounded-2xl bg-black/70 p-3 backdrop-blur-md shadow-xl"
            style={{ border: "1px solid rgb(var(--accent) / 0.25)" }}
            onMouseLeave={() => setOpen(false)}
        >
          <div className="grid grid-cols-2 gap-3">
            {PRESETS.map(p => {
              const split = isWhiteish(p.bg);   // só divide quando o fundo do site é branco
              const backgroundStyle = split
                ? { backgroundImage: `linear-gradient(135deg, #ffffff 0 50%, ${p.accent} 50% 100%)` } // branco + accent, sem degradê
                : { backgroundColor: p.bg };     // card sólido na cor de fundo do tema

              // pílula usa contraste com a "base" visual do card
              const pillBaseHex = split ? "#ffffff" : p.bg;
              const labelStyle = pillColors(pillBaseHex);
              const isActive = theme === p.key;

              return (
                <button
                  key={p.key}
                  onClick={() => { applyTheme(p.key); setOpen(false); }}
                  className={`group relative h-20 rounded-xl border overflow-hidden text-left transition
                    hover:scale-[1.02] focus:outline-none ${isActive ? "ring-2 ring-offset-[2px] ring-offset-black/30" : ""}`}
                  style={{
                    borderColor: "rgba(255,255,255,.12)",
                    ...backgroundStyle,
                    boxShadow: isActive ? `0 0 0 2px ${p.accent}` : undefined,
                  }}
                  title={p.name}
                >
                  {/* pílula de legibilidade do nome */}
                  <span
                    className="absolute bottom-2 left-2 inline-flex items-center rounded-md px-2 py-[3px] text-[12px] font-medium"
                    style={{
                      background: labelStyle.bg,
                      color: labelStyle.fg,
                      border: `1px solid ${labelStyle.border}`,
                      backdropFilter: "blur(2px)",
                    }}
                  >
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
