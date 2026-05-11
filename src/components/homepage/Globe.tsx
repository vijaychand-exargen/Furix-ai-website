"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

type V3 = [number, number, number];
type Sev = "critical" | "high" | "medium";

const RGB: Record<Sev, string> = { critical: "224,40,46", high: "217,67,30", medium: "232,97,26" };
const HEX: Record<Sev, string> = { critical: "#E0282E", high: "#D9431E", medium: "#E8611A" };

// ── geo math ─────────────────────────────────────────────────
const v3 = (lat: number, lon: number): V3 => {
  const p = lat * Math.PI / 180, t = lon * Math.PI / 180;
  return [Math.cos(p) * Math.cos(t), Math.sin(p), Math.cos(p) * Math.sin(t)];
};
const ry = ([x, y, z]: V3, a: number): V3 => {
  const c = Math.cos(a), s = Math.sin(a);
  return [x * c + z * s, y, -x * s + z * c];
};
const pr = ([x, y]: V3, cx: number, cy: number, R: number): [number, number] =>
  [cx + x * R, cy - y * R];

function slerp(a: V3, b: V3, t: number): V3 {
  const d = Math.min(1, Math.max(-1, a[0]*b[0]+a[1]*b[1]+a[2]*b[2]));
  const om = Math.acos(d);
  if (Math.abs(om) < 1e-4) return [a[0]+t*(b[0]-a[0]), a[1]+t*(b[1]-a[1]), a[2]+t*(b[2]-a[2])];
  const S = Math.sin(om), s1 = Math.sin((1-t)*om)/S, s2 = Math.sin(t*om)/S;
  return [s1*a[0]+s2*b[0], s1*a[1]+s2*b[1], s1*a[2]+s2*b[2]];
}
const arcPt = (a: V3, b: V3, t: number, h: number): V3 => {
  const p = slerp(a, b, t), lift = 1 + h * Math.sin(Math.PI * t);
  return [p[0]*lift, p[1]*lift, p[2]*lift];
};

// ── data ──────────────────────────────────────────────────────
const CITIES = [
  { id:"nyc", label:"New York",      lat: 41,    lon: -74,   role:"target", sev:"critical" as Sev },
  { id:"sfo", label:"San Francisco", lat: 37.5,  lon:-122,   role:"target", sev:"high"     as Sev },
  { id:"lon", label:"London",        lat: 51.5,  lon:   0,   role:"target", sev:"critical" as Sev },
  { id:"fra", label:"Frankfurt",     lat: 50.1,  lon:   8.7, role:"target", sev:"high"     as Sev },
  { id:"msc", label:"Moscow",        lat: 55.8,  lon:  37.6, role:"source", sev:"critical" as Sev },
  { id:"bei", label:"Beijing",       lat: 39.9,  lon: 116.4, role:"source", sev:"critical" as Sev },
  { id:"sha", label:"Shanghai",      lat: 31.2,  lon: 121.5, role:"source", sev:"high"     as Sev },
  { id:"sin", label:"Singapore",     lat:  1.35, lon: 103.8, role:"source", sev:"high"     as Sev },
  { id:"dub", label:"Dubai",         lat: 25.2,  lon:  55.3, role:"source", sev:"medium"   as Sev },
  { id:"tok", label:"Tokyo",         lat: 35.7,  lon: 139.7, role:"target", sev:"high"     as Sev },
  { id:"sao", label:"São Paulo",     lat:-23.5,  lon: -46.6, role:"source", sev:"medium"   as Sev },
  { id:"lag", label:"Lagos",         lat:  6.5,  lon:   3.4, role:"source", sev:"medium"   as Sev },
  { id:"syd", label:"Sydney",        lat:-33.9,  lon: 151.2, role:"target", sev:"medium"   as Sev },
];

const ATTACKS = [
  { from:"msc", to:"nyc", sev:"critical" as Sev, delay:0,   period:9   },
  { from:"bei", to:"sfo", sev:"critical" as Sev, delay:1.5, period:10  },
  { from:"bei", to:"lon", sev:"high"     as Sev, delay:0.8, period:8   },
  { from:"sin", to:"fra", sev:"high"     as Sev, delay:2.2, period:9   },
  { from:"dub", to:"fra", sev:"medium"   as Sev, delay:3.2, period:11  },
  { from:"lag", to:"lon", sev:"medium"   as Sev, delay:1.9, period:9   },
  { from:"sao", to:"nyc", sev:"high"     as Sev, delay:4.1, period:10  },
  { from:"msc", to:"fra", sev:"critical" as Sev, delay:0.5, period:8.5 },
  { from:"sha", to:"tok", sev:"high"     as Sev, delay:5.0, period:7   },
  { from:"bei", to:"syd", sev:"medium"   as Sev, delay:3.8, period:12  },
];

// continent outlines [lat, lon]
const CONTINENTS: Array<[number, number][]> = [
  // North America
  [[70,-168],[72,-140],[70,-100],[68,-80],[48,-65],[46,-55],[44,-65],
   [40,-70],[35,-75],[25,-78],[15,-85],[8,-82],[8,-78],[12,-77],
   [18,-85],[20,-98],[22,-105],[28,-118],[38,-120],[48,-124],
   [55,-135],[60,-150],[64,-162],[70,-168]],
  // South America
  [[12,-78],[12,-65],[2,-50],[-5,-35],[-22,-38],[-30,-43],[-38,-52],
   [-52,-58],[-55,-68],[-48,-72],[-38,-70],[-28,-65],[-18,-68],
   [-8,-72],[0,-80],[8,-80],[12,-78]],
  // Europe + Scandinavia
  [[36,-10],[36,36],[42,36],[42,28],[48,28],[58,30],[65,28],[72,28],
   [70,16],[62,8],[58,8],[56,12],[54,8],[52,2],[50,0],[48,-5],[43,-8],[36,-10]],
  // Africa
  [[35,-18],[38,38],[28,50],[15,52],[5,45],[-5,42],[-12,40],[-22,35],
   [-35,28],[-35,18],[-28,12],[-15,10],[0,8],[5,0],[12,-5],[22,-18],[35,-18]],
  // Asia
  [[78,60],[82,100],[75,140],[68,175],[62,180],[58,170],[50,155],
   [45,145],[38,140],[22,125],[18,105],[22,90],[18,78],[18,72],
   [22,60],[28,50],[38,42],[48,45],[55,55],[65,60],[78,60]],
  // Australia
  [[-22,114],[-15,125],[-12,138],[-18,148],[-28,155],[-38,152],
   [-40,145],[-35,138],[-35,128],[-30,120],[-28,115],[-22,114]],
  // Greenland
  [[76,-58],[84,-30],[78,-18],[70,-18],[60,-30],[60,-45],[68,-55],[76,-58]],
  // Japan
  [[34,130],[34,136],[38,141],[43,141],[43,138],[34,132],[34,130]],
  // UK
  [[50,-5],[50,2],[58,-2],[58,-6],[54,-6],[50,-5]],
];

// ── component ─────────────────────────────────────────────────
export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const SIZE = 640;
    canvas.width  = SIZE;
    canvas.height = SIZE;
    const cx = SIZE / 2, cy = SIZE / 2, R = SIZE * 0.415;
    const cityMap = Object.fromEntries(CITIES.map(c => [c.id, c]));
    const t0 = performance.now();
    const INIT = 0.28; // start rotated to show Atlantic-centered view

    // pre-compute grid point arrays (do once, not per frame)
    const latLines = [-60,-30,0,30,60].map(lat =>
      Array.from({ length: 121 }, (_, i) => v3(lat, i * 3 - 180))
    );
    const lonLines = [-150,-120,-90,-60,-30,0,30,60,90,120,150,180].map(lon =>
      Array.from({ length: 57 }, (_, i) => v3(i * 3 - 84, lon))
    );

    function drawPolyline(pts: V3[], rot: number, style: string, width: number, glow?: string) {
      ctx.strokeStyle = style;
      ctx.lineWidth = width;
      if (glow) { ctx.shadowBlur = 5; ctx.shadowColor = glow; }
      let open = false;
      ctx.beginPath();
      for (const p of pts) {
        const rv = ry(p, rot);
        if (rv[2] < 0.015) {
          if (open) { ctx.stroke(); ctx.beginPath(); open = false; }
          continue;
        }
        const [sx, sy] = pr(rv, cx, cy, R);
        if (!open) { ctx.moveTo(sx, sy); open = true; } else ctx.lineTo(sx, sy);
      }
      if (open) ctx.stroke();
      if (glow) ctx.shadowBlur = 0;
    }

    function frame(now: number) {
      const elapsed = (now - t0) / 1000;
      const rot = INIT + elapsed * 0.075;

      ctx.clearRect(0, 0, SIZE, SIZE);

      // ── very subtle warm haze (no hard border) ────────────
      const haze = ctx.createRadialGradient(cx, cy, R * 0.5, cx, cy, R * 1.18);
      haze.addColorStop(0,   "rgba(224,40,46,0.03)");
      haze.addColorStop(0.8, "rgba(224,40,46,0.05)");
      haze.addColorStop(1,   "rgba(0,0,0,0)");
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.fillStyle = haze; ctx.fill();

      // ── clip lines to sphere (no fill — page bg shows) ────
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

      // ── graticule ─────────────────────────────────────────
      for (const pts of latLines)
        drawPolyline(pts, rot,
          pts === latLines[2] ? "rgba(201,27,33,0.20)" : "rgba(201,27,33,0.09)",
          pts === latLines[2] ? 0.9 : 0.5);
      for (const pts of lonLines)
        drawPolyline(pts, rot, "rgba(201,27,33,0.09)", 0.5);

      // ── continent outlines ────────────────────────────────
      for (const outline of CONTINENTS)
        drawPolyline(outline.map(([lt, ln]) => v3(lt, ln)), rot,
                     "rgba(201,27,33,0.40)", 1.2, "rgba(201,27,33,0.35)");

      // ── attack arcs ───────────────────────────────────────
      for (const atk of ATTACKS) {
        const fc = cityMap[atk.from], tc = cityMap[atk.to];
        if (!fc || !tc) continue;
        const p1 = ry(v3(fc.lat, fc.lon), rot);
        const p2 = ry(v3(tc.lat, tc.lon), rot);
        const cycT = ((elapsed + atk.delay) % atk.period) / atk.period;
        if (cycT > 0.80) continue;
        const headT = cycT / 0.80;
        const tailT = Math.max(0, headT - 0.32);
        const rgb = RGB[atk.sev];
        const ARC_H = 0.48, STEPS = 48;

        // comet trail
        for (let i = 0; i < STEPS; i++) {
          const ta = tailT + (i / STEPS) * (headT - tailT);
          const tb = tailT + ((i + 1) / STEPS) * (headT - tailT);
          const va = arcPt(p1, p2, ta, ARC_H);
          const vb = arcPt(p1, p2, tb, ARC_H);
          if (va[2] < 0.01 || vb[2] < 0.01) continue;
          const [ax, ay] = pr(va, cx, cy, R);
          const [bx, by] = pr(vb, cx, cy, R);
          const prog = (ta - tailT) / (headT - tailT + 1e-6);
          const alpha = prog * 0.9 * Math.min(1, va[2] * 2.5);
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by);
          ctx.strokeStyle = `rgba(${rgb},${alpha})`;
          ctx.lineWidth = atk.sev === "critical" ? 2.4 : 1.6;
          ctx.stroke();
        }

        // particle head
        const hv = arcPt(p1, p2, headT, ARC_H);
        if (hv[2] > 0.04) {
          const [hx, hy] = pr(hv, cx, cy, R);
          const depth = Math.min(1, hv[2] * 2);
          const hr = (atk.sev === "critical" ? 5.5 : 3.8) * depth;
          ctx.beginPath(); ctx.arc(hx, hy, hr * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb},0.12)`; ctx.fill();
          ctx.shadowBlur = 18; ctx.shadowColor = HEX[atk.sev];
          ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2);
          ctx.fillStyle = HEX[atk.sev]; ctx.fill();
          ctx.shadowBlur = 0;
          ctx.beginPath(); ctx.arc(hx, hy, hr * 0.38, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,230,230,0.95)"; ctx.fill();
        }
      }

      // ── city nodes ────────────────────────────────────────
      CITIES.forEach((city, idx) => {
        const rv = ry(v3(city.lat, city.lon), rot);
        if (rv[2] < 0.06) return;
        const [sx, sy] = pr(rv, cx, cy, R);
        const depth = Math.min(1, rv[2] * 1.5);
        const rgb = RGB[city.sev], hex = HEX[city.sev];

        // pulse rings for sources
        if (city.role === "source") {
          for (let ring = 0; ring < 3; ring++) {
            const t = ((elapsed * 0.52 + idx * 0.31 + ring * 0.33) % 1);
            ctx.beginPath();
            ctx.arc(sx, sy, (3 + t * 22) * depth, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${rgb},${(1 - t) * 0.55 * depth})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // glow halo
        ctx.beginPath(); ctx.arc(sx, sy, (city.role === "target" ? 12 : 9) * depth, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},${0.12 * depth})`; ctx.fill();

        // main dot
        const dr = (city.role === "source" ? 4 : 5.5) * depth;
        ctx.shadowBlur = 14 * depth; ctx.shadowColor = hex;
        ctx.beginPath(); ctx.arc(sx, sy, dr, 0, Math.PI * 2);
        ctx.fillStyle = hex; ctx.fill();
        ctx.shadowBlur = 0;

        if (city.role === "target") {
          ctx.beginPath(); ctx.arc(sx, sy, dr + 5.5 * depth, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rgb},${0.45 * depth})`; ctx.lineWidth = 0.9; ctx.stroke();
          ctx.beginPath(); ctx.arc(sx, sy, 2 * depth, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.fill();
        }

        if (depth > 0.25) {
          ctx.font = `600 9.5px "JetBrains Mono", ui-monospace, monospace`;
          ctx.fillStyle = `rgba(30,20,20,${Math.min(0.72, depth * 0.85)})`;
          ctx.fillText(city.label, sx + 8, sy - 3);
        }
      });

      ctx.restore(); // end globe clip

      rafRef.current = requestAnimationFrame(frame);
    }

    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.90 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full flex items-center justify-center lg:justify-end"
    >
      {/* very soft warm accent under the globe */}
      <div
        aria-hidden
        className="absolute inset-[12%] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,27,33,0.08) 0%, rgba(232,97,26,0.04) 55%, transparent 80%)",
          filter: "blur(50px)",
        }}
      />
      <canvas
        ref={canvasRef}
        className="w-full max-w-[520px] mx-auto block"
        style={{ aspectRatio: "1 / 1" }}
      />
    </motion.div>
  );
}
