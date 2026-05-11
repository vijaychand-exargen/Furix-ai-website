"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// ── Canvas ──────────────────────────────────────────────────────
const VW = 640;
const VH = 320;
const geo = (lon: number, lat: number): [number, number] => [
  ((lon + 180) / 360) * VW,
  ((90 - lat) / 180) * VH,
];
const pd = (pts: [number, number][]) =>
  pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";

// ── World map polygons ──────────────────────────────────────────
const POLYS: [number, number][][] = [
  // North America
  [geo(-168,70),geo(-152,60),geo(-135,55),geo(-125,48),geo(-120,38),
   geo(-118,28),geo(-110,22),geo(-98,20),geo(-90,15),geo(-85,10),
   geo(-82,8),geo(-88,16),geo(-90,18),geo(-80,25),geo(-82,30),
   geo(-75,35),geo(-70,40),geo(-65,44),geo(-55,46),geo(-65,55),
   geo(-75,60),geo(-85,65),geo(-95,70),geo(-130,70),geo(-165,72)],
  // South America
  [geo(-78,12),geo(-65,12),geo(-50,2),geo(-35,-5),geo(-38,-22),
   geo(-43,-30),geo(-52,-38),geo(-58,-52),geo(-68,-55),geo(-72,-48),
   geo(-70,-38),geo(-65,-28),geo(-68,-18),geo(-72,-8),geo(-80,0),geo(-80,8)],
  // Europe + Scandinavia
  [geo(-10,36),geo(36,36),geo(36,42),geo(28,42),geo(28,48),
   geo(30,58),geo(28,65),geo(28,72),geo(16,70),geo(8,62),
   geo(8,58),geo(12,56),geo(8,54),geo(2,52),geo(0,50),
   geo(-5,48),geo(-8,43)],
  // Africa
  [geo(-18,35),geo(38,38),geo(50,28),geo(52,15),geo(45,5),
   geo(42,-5),geo(40,-12),geo(35,-22),geo(28,-35),geo(18,-35),
   geo(12,-28),geo(10,-15),geo(8,0),geo(0,5),geo(-5,12),geo(-18,22)],
  // Asia (Russia + continent)
  [geo(60,78),geo(100,82),geo(140,75),geo(175,68),geo(180,62),
   geo(170,58),geo(155,50),geo(145,45),geo(140,38),geo(125,22),
   geo(105,18),geo(90,22),geo(78,18),geo(72,18),geo(60,22),
   geo(50,28),geo(42,38),geo(45,48),geo(55,55),geo(60,65)],
  // Australia
  [geo(114,-22),geo(125,-15),geo(138,-12),geo(148,-18),
   geo(155,-28),geo(152,-38),geo(145,-40),geo(138,-35),
   geo(128,-35),geo(120,-30),geo(115,-28)],
  // Greenland
  [geo(-58,76),geo(-30,84),geo(-18,78),geo(-18,70),geo(-30,60),geo(-45,60),geo(-55,68)],
  // Japan
  [geo(130,33),geo(136,34),geo(141,38),geo(141,43),geo(138,43),geo(132,34)],
  // UK
  [geo(-6,57),geo(-2,58),geo(2,52),geo(-2,50),geo(-5,50),geo(-5,54)],
  // Madagascar
  [geo(44,-13),geo(50,-16),geo(50,-24),geo(44,-26),geo(43,-20)],
];

// ── Cities ──────────────────────────────────────────────────────
type Sev = "critical" | "high" | "medium";
const RAW_CITIES = [
  { id:"nyc", label:"New York",      lon:-74,   lat:41,    role:"target", sev:"critical" as Sev },
  { id:"sfo", label:"San Francisco", lon:-122,  lat:37.5,  role:"target", sev:"high"     as Sev },
  { id:"lon", label:"London",        lon:0,     lat:51.5,  role:"target", sev:"critical" as Sev },
  { id:"fra", label:"Frankfurt",     lon:8.7,   lat:50.1,  role:"target", sev:"high"     as Sev },
  { id:"par", label:"Paris",         lon:2.3,   lat:48.9,  role:"target", sev:"high"     as Sev },
  { id:"msc", label:"Moscow",        lon:37.6,  lat:55.8,  role:"source", sev:"critical" as Sev },
  { id:"bei", label:"Beijing",       lon:116.4, lat:39.9,  role:"source", sev:"critical" as Sev },
  { id:"sha", label:"Shanghai",      lon:121.5, lat:31.2,  role:"source", sev:"high"     as Sev },
  { id:"sin", label:"Singapore",     lon:103.8, lat:1.35,  role:"source", sev:"high"     as Sev },
  { id:"dub", label:"Dubai",         lon:55.3,  lat:25.2,  role:"source", sev:"medium"   as Sev },
  { id:"tok", label:"Tokyo",         lon:139.7, lat:35.7,  role:"target", sev:"high"     as Sev },
  { id:"sao", label:"São Paulo",     lon:-46.6, lat:-23.5, role:"source", sev:"medium"   as Sev },
  { id:"lag", label:"Lagos",         lon:3.4,   lat:6.5,   role:"source", sev:"medium"   as Sev },
  { id:"syd", label:"Sydney",        lon:151.2, lat:-33.9, role:"target", sev:"medium"   as Sev },
];
const CITIES = RAW_CITIES.map(c => ({ ...c, x: geo(c.lon, c.lat)[0], y: geo(c.lon, c.lat)[1] }));
const CM = Object.fromEntries(CITIES.map(c => [c.id, c]));

// ── Arc math ────────────────────────────────────────────────────
function arcMeta(fId: string, tId: string) {
  const f = CM[fId], t = CM[tId];
  const mx = (f.x + t.x) / 2;
  const my = (f.y + t.y) / 2;
  const dist = Math.hypot(t.x - f.x, t.y - f.y);
  const cy = Math.max(my - dist * 0.42, -12);
  return { f, t, mx, cy };
}
function arcD(fId: string, tId: string) {
  const { f, t, mx, cy } = arcMeta(fId, tId);
  return `M${f.x.toFixed(1)},${f.y.toFixed(1)} Q${mx.toFixed(1)},${cy.toFixed(1)} ${t.x.toFixed(1)},${t.y.toFixed(1)}`;
}
function bezKF(fId: string, tId: string, n = 40) {
  const { f, t, mx, cy } = arcMeta(fId, tId);
  const xs: number[] = [], ys: number[] = [];
  for (let i = 0; i <= n; i++) {
    const p = i / n, q = 1 - p;
    xs.push(q * q * f.x + 2 * q * p * mx + p * p * t.x);
    ys.push(q * q * f.y + 2 * q * p * cy + p * p * t.y);
  }
  return { xs, ys };
}

interface Attack { from: string; to: string; sev: Sev; delay: number; dur: number; kf: { xs: number[]; ys: number[] } }
const ATTACKS: Attack[] = [
  { from:"msc", to:"nyc", sev:"critical", delay:0,   dur:3.8 },
  { from:"bei", to:"sfo", sev:"critical", delay:2.5, dur:4.2 },
  { from:"bei", to:"lon", sev:"high",     delay:1.2, dur:3.5 },
  { from:"sha", to:"tok", sev:"high",     delay:4.0, dur:2.8 },
  { from:"dub", to:"fra", sev:"medium",   delay:1.8, dur:3.2 },
  { from:"lag", to:"lon", sev:"medium",   delay:3.3, dur:3.4 },
  { from:"sao", to:"nyc", sev:"high",     delay:5.0, dur:3.8 },
  { from:"msc", to:"fra", sev:"critical", delay:0.8, dur:3.5 },
  { from:"sin", to:"par", sev:"high",     delay:2.2, dur:3.6 },
  { from:"bei", to:"syd", sev:"medium",   delay:3.8, dur:4.5 },
].map(a => ({ ...a, kf: bezKF(a.from, a.to) }));

const SC: Record<Sev, string> = { critical:"#C91B21", high:"#D9431E", medium:"#E8611A" };

// ── Feed data ───────────────────────────────────────────────────
const FEED_POOL = [
  { cc:"RU", type:"Ransomware",   target:"Finance",       sev:"critical" as Sev },
  { cc:"CN", type:"APT",          target:"Government",    sev:"critical" as Sev },
  { cc:"KP", type:"Zero-Day",     target:"Defense",       sev:"critical" as Sev },
  { cc:"IR", type:"Supply Chain", target:"Energy",        sev:"critical" as Sev },
  { cc:"RO", type:"Brute Force",  target:"Healthcare",    sev:"high"     as Sev },
  { cc:"BR", type:"DDoS",         target:"Telecom",       sev:"high"     as Sev },
  { cc:"NG", type:"Phishing",     target:"Retail",        sev:"medium"   as Sev },
  { cc:"VN", type:"DDoS",         target:"Technology",    sev:"medium"   as Sev },
  { cc:"UA", type:"Malware",      target:"Government",    sev:"high"     as Sev },
  { cc:"IN", type:"Credential",   target:"Finance",       sev:"medium"   as Sev },
  { cc:"CN", type:"SQL Injection",target:"Healthcare",    sev:"high"     as Sev },
  { cc:"RU", type:"Botnet C2",    target:"ISP",           sev:"high"     as Sev },
];

const VECTORS = [
  { name:"Ransomware",    pct:34, color:"#C91B21" },
  { name:"DDoS",          pct:28, color:"#D9431E" },
  { name:"Phishing",      pct:22, color:"#E8611A" },
  { name:"SQL / Injection",pct:16,color:"#F07A16" },
];

const PD = [0,0.5,1.0,1.5,2.0,2.5,3.0,3.5,0.25,0.75,1.25,1.75,2.25,2.75];

// ── Component ───────────────────────────────────────────────────
export default function ThreatMap() {
  const [count, setCount]   = useState(0);
  const [blocked, setBlocked] = useState(0);
  const [feedTop, setFeedTop] = useState(0);
  const [utc, setUtc]       = useState("--:--");

  useEffect(() => {
    setCount(2847); setBlocked(14200);
    setUtc(new Date().toUTCString().slice(17, 22));
    const c = setInterval(() => setCount(n  => n + Math.floor(Math.random() * 3 + 1)), 2200);
    const b = setInterval(() => setBlocked(n => n + Math.floor(Math.random() * 8 + 2)), 1800);
    const f = setInterval(() => setFeedTop(n => (n + 1) % FEED_POOL.length), 2400);
    const u = setInterval(() => setUtc(new Date().toUTCString().slice(17, 22)), 30_000);
    return () => { clearInterval(c); clearInterval(b); clearInterval(f); clearInterval(u); };
  }, []);

  const feed = Array.from({ length: 6 }, (_, i) => FEED_POOL[(feedTop + i) % FEED_POOL.length]);

  const fmtBlocked = (n: number) =>
    n >= 1000 ? `${(n / 1000).toFixed(1)}K` : `${n}`;

  return (
    <div className="relative w-full select-none">

      {/* ── Header bar ────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-2.5 px-0.5">
        <div className="flex items-center gap-2">
          <span className="relative flex-shrink-0 h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-brand-red pulse-ring opacity-60" />
            <span className="absolute inset-0 rounded-full bg-brand-red" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-muted font-semibold">
            Global Threat Intelligence
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] text-fg-subtle tabular">{utc} UTC</span>
          <span className="font-mono text-[8px] font-bold text-brand-red tracking-widest border border-brand-red/30 bg-brand-red/6 rounded px-1.5 py-0.5">
            LIVE
          </span>
        </div>
      </div>

      {/* ── Map panel ─────────────────────────────────────────── */}
      <div
        className="relative rounded-2xl overflow-hidden border border-border-default"
        style={{
          background: "#F9F9FB",
          boxShadow: "0 6px 30px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
      >
        <svg viewBox={`0 0 ${VW} ${VH}`} className="w-full block" xmlns="http://www.w3.org/2000/svg">
          <defs>
            {/* Dot-matrix fill for land areas */}
            <pattern id="ftLandDot" x="0" y="0" width="6.5" height="6.5" patternUnits="userSpaceOnUse">
              <circle cx="3.25" cy="3.25" r="1.05" fill="rgba(201,27,33,0.18)" />
            </pattern>

            {/* Per-arc gradient: dim at source → bright at destination */}
            {ATTACKS.map((a, i) => (
              <linearGradient
                key={`g${i}`} id={`ftAg${i}`}
                x1={CM[a.from].x} y1={CM[a.from].y}
                x2={CM[a.to].x}   y2={CM[a.to].y}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%"   stopColor={SC[a.sev]} stopOpacity="0.15" />
                <stop offset="55%"  stopColor={SC[a.sev]} stopOpacity="0.80" />
                <stop offset="100%" stopColor={SC[a.sev]} stopOpacity="1.00" />
              </linearGradient>
            ))}
          </defs>

          {/* Graticule */}
          {[-60,-30,30,60].map(lat => {
            const y = geo(0, lat)[1];
            return <line key={`la${lat}`} x1={0} y1={y} x2={VW} y2={y} stroke="rgba(201,27,33,0.055)" strokeWidth="0.5" />;
          })}
          {[-120,-60,0,60,120].map(lon => {
            const x = geo(lon, 0)[0];
            return <line key={`lo${lon}`} x1={x} y1={0} x2={x} y2={VH} stroke="rgba(201,27,33,0.055)" strokeWidth="0.5" />;
          })}
          {/* Equator accent */}
          <line x1={0} y1={geo(0,0)[1]} x2={VW} y2={geo(0,0)[1]} stroke="rgba(201,27,33,0.13)" strokeWidth="0.8" strokeDasharray="4 6" />

          {/* Continent dot-matrix fills */}
          {POLYS.map((pts, i) => (
            <path key={`poly${i}`} d={pd(pts)}
              fill="url(#ftLandDot)"
              stroke="rgba(201,27,33,0.20)"
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
          ))}

          {/* Attack arcs (gradient stroke, draw-in animation) */}
          {ATTACKS.map((a, i) => (
            <motion.path
              key={`arc${i}`}
              d={arcD(a.from, a.to)}
              fill="none"
              stroke={`url(#ftAg${i})`}
              strokeWidth={a.sev === "critical" ? 1.8 : 1.2}
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 0.85, 0] }}
              transition={{ duration: a.dur, delay: a.delay, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
              style={{ filter: `drop-shadow(0 0 4px ${SC[a.sev]})` }}
            />
          ))}

          {/* Travelling particle on each arc */}
          {ATTACKS.map((a, i) => (
            <motion.circle
              key={`par${i}`}
              r={a.sev === "critical" ? 3.2 : 2.2}
              fill={SC[a.sev]}
              animate={{
                cx: a.kf.xs,
                cy: a.kf.ys,
                opacity: [0, 0, 1, 1, 1, 0.6, 0],
              }}
              transition={{
                duration: a.dur,
                delay: a.delay + 0.08,
                repeat: Infinity,
                repeatDelay: 4.5,
                ease: "linear",
                opacity: { times: [0, 0.04, 0.08, 0.88, 0.92, 0.97, 1], ease: "linear" },
              }}
              style={{ filter: `drop-shadow(0 0 6px ${SC[a.sev]}) drop-shadow(0 0 12px ${SC[a.sev]}80)` }}
            />
          ))}

          {/* City nodes */}
          {CITIES.map((city, idx) => {
            const col = SC[city.sev];
            const isSource = city.role === "source";
            return (
              <g key={city.id}>
                {isSource && (
                  <motion.circle
                    cx={city.x} cy={city.y}
                    fill="none" stroke={col} strokeWidth="0.8"
                    initial={{ r: 3, opacity: 0.85 }}
                    animate={{ r: [3, 20], opacity: [0.85, 0] }}
                    transition={{ duration: 2.8, delay: PD[idx % PD.length], repeat: Infinity, repeatDelay: 1.4, ease: "easeOut" }}
                  />
                )}
                {/* Glow halo for targets */}
                {!isSource && (
                  <circle cx={city.x} cy={city.y} r={10}
                    fill={`${col}10`} stroke={col} strokeWidth="0.5" opacity="0.5" />
                )}
                {/* Core dot */}
                <circle cx={city.x} cy={city.y}
                  r={isSource ? 3.5 : 5}
                  fill={col}
                  style={{ filter: `drop-shadow(0 0 ${isSource ? 7 : 5}px ${col})` }}
                />
                {/* Target crosshair */}
                {!isSource && (
                  <>
                    <circle cx={city.x} cy={city.y} r={7.5} fill="none" stroke={col} strokeWidth="0.8" opacity="0.5" />
                    <circle cx={city.x} cy={city.y} r={2.2} fill="white" opacity="0.9" />
                  </>
                )}
                {/* Label */}
                <text
                  x={city.x + 7} y={city.y - 4}
                  fontSize="6.5"
                  fill={isSource ? "rgba(201,27,33,0.85)" : "rgba(13,13,18,0.52)"}
                  fontFamily="monospace" fontWeight="600"
                  style={{ pointerEvents: "none" }}
                >
                  {city.label}
                </text>
              </g>
            );
          })}

          {/* Horizontal scan sweep */}
          <motion.rect
            x={0} y={0} width={VW} height={1.5}
            fill="rgba(201,27,33,0.25)"
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: [0, VH], opacity: [0, 0.9, 0.6, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, repeatDelay: 5.5, ease: "linear" }}
          />
        </svg>

        {/* Live counters overlay */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {[
            { label: "Threats",   value: count.toLocaleString() },
            { label: "Nations",   value: "89" },
            { label: "Blocked/h", value: fmtBlocked(blocked) },
          ].map(s => (
            <div
              key={s.label}
              className="flex items-center gap-1.5 bg-white/92 backdrop-blur-md rounded-lg px-2 py-1 border border-border-default"
              style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.08)" }}
            >
              <span className="font-mono text-[8px] text-fg-subtle uppercase tracking-wider">{s.label}</span>
              <span className="font-mono text-[10px] font-bold text-brand-red tabular">{s.value}</span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-2 left-3">
          <span className="font-mono text-[7px] uppercase tracking-[0.2em] text-fg-subtle/35">
            Furix AI · Threat Intelligence Platform
          </span>
        </div>
      </div>

      {/* ── Bottom panels ─────────────────────────────────────── */}
      <div className="mt-2.5 grid grid-cols-[1fr_1.1fr] gap-2.5">

        {/* Attack vector breakdown */}
        <div
          className="rounded-2xl border border-border-default bg-surface-1 overflow-hidden"
          style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}
        >
          <div className="px-3 py-2 border-b border-border-subtle">
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-fg-muted font-semibold">
              Attack Vectors
            </span>
          </div>
          <div className="px-3 py-2.5 space-y-2.5">
            {VECTORS.map((v, i) => (
              <motion.div
                key={v.name}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.12 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[9px] text-fg-muted">{v.name}</span>
                  <span className="font-mono text-[9px] font-bold tabular" style={{ color: v.color }}>{v.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(0,0,0,0.07)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${v.color}99, ${v.color})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${v.pct}%` }}
                    transition={{ duration: 1.4, delay: 0.6 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Live threat feed */}
        <div
          className="rounded-2xl border border-border-default bg-surface-1 overflow-hidden"
          style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}
        >
          <div className="px-3 py-2 border-b border-border-subtle flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full flex-shrink-0 bg-brand-red"
              style={{ boxShadow: "0 0 6px rgba(201,27,33,0.9)" }}
            />
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-fg-muted font-semibold">
              Live Feed
            </span>
          </div>
          <div className="divide-y divide-border-subtle">
            {feed.map((entry, i) => (
              <motion.div
                key={`${feedTop}-${i}`}
                className="flex items-center gap-2 px-3 py-[5px]"
                initial={i === 0 ? { opacity: 0, y: -6 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                style={{ backgroundColor: i === 0 ? `${SC[entry.sev]}0d` : "transparent" }}
              >
                {/* Severity dot */}
                <span
                  className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                  style={{
                    background: SC[entry.sev],
                    boxShadow: i === 0 ? `0 0 5px ${SC[entry.sev]}` : "none",
                  }}
                />
                {/* Country code */}
                <span className="font-mono text-[8px] text-fg-subtle border border-border-default rounded px-1 py-px flex-shrink-0 tracking-wide">
                  {entry.cc}
                </span>
                {/* Attack type */}
                <span className="font-mono text-[9px] text-fg-muted flex-1 truncate">{entry.type}</span>
                {/* Target sector */}
                <span
                  className="font-mono text-[8px] font-semibold flex-shrink-0"
                  style={{ color: SC[entry.sev], opacity: 0.85 }}
                >
                  {entry.target}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
