import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";
import { getArticle, formatDate } from "@/lib/blog";

export const runtime = "nodejs";

interface Ctx {
  params: Promise<{ slug: string }>;
}

export async function GET(_req: Request, ctx: Ctx) {
  const { slug } = await ctx.params;
  const article = getArticle(slug);
  if (!article) return new Response("Not found", { status: 404 });

  const logoBuffer = await readFile(
    join(process.cwd(), "public", "furix-logo-2026.png")
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          background: "#0A0A0F",
          padding: 60,
          fontFamily: "system-ui",
        }}
      >
        {/* Atmosphere */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(224,40,46,0.30), transparent 65%)",
          }}
        />
        {/* Top hairline */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background:
              "linear-gradient(to right, transparent, rgba(224,40,46,0.6), transparent)",
          }}
        />
        {/* Corner brackets */}
        {(["tl", "tr", "bl", "br"] as const).map((pos) => {
          const horizontal = pos.includes("l") ? { left: 30 } : { right: 30 };
          const vertical = pos.includes("t") ? { top: 30 } : { bottom: 30 };
          const borders =
            pos === "tl"
              ? { borderTop: "2px solid #E0282E", borderLeft: "2px solid #E0282E" }
              : pos === "tr"
              ? { borderTop: "2px solid #E0282E", borderRight: "2px solid #E0282E" }
              : pos === "bl"
              ? { borderBottom: "2px solid #E0282E", borderLeft: "2px solid #E0282E" }
              : { borderBottom: "2px solid #E0282E", borderRight: "2px solid #E0282E" };
          return (
            <div
              key={pos}
              style={{
                position: "absolute",
                ...horizontal,
                ...vertical,
                width: 22,
                height: 22,
                ...borders,
                display: "flex",
              }}
            />
          );
        })}

        {/* Top: stamp + classification chips */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src={logoSrc} width={56} height={56} style={{ objectFit: "contain" }} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  color: "#F5F5F7",
                  fontSize: 16,
                  letterSpacing: 4,
                  textTransform: "uppercase",
                  fontWeight: 700,
                  display: "flex",
                }}
              >
                <span>FURI</span>
                <span style={{ color: "#E0282E" }}>X</span>
              </span>
              <span
                style={{
                  color: "#E0282E",
                  fontSize: 12,
                  letterSpacing: 5,
                  textTransform: "uppercase",
                  marginTop: 4,
                  fontWeight: 600,
                }}
              >
                / FEED
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, fontFamily: "ui-monospace, monospace" }}>
            {article.classification && (
              <span
                style={{
                  fontSize: 11,
                  padding: "5px 9px",
                  borderRadius: 4,
                  border: "1px solid rgba(255,255,255,0.10)",
                  color: "#A1A1AA",
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                }}
              >
                {article.classification}
              </span>
            )}
            {article.intelCode && (
              <span
                style={{
                  fontSize: 11,
                  padding: "5px 9px",
                  borderRadius: 4,
                  border: "1px solid rgba(224,40,46,0.40)",
                  background: "rgba(224,40,46,0.06)",
                  color: "#E0282E",
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                }}
              >
                {article.intelCode}
              </span>
            )}
          </div>
        </div>

        {/* Center: eagle + title */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: -40,
                background:
                  "radial-gradient(circle, rgba(224,40,46,0.45) 0%, transparent 60%)",
                display: "flex",
              }}
            />
            <img
              src={logoSrc}
              width={300}
              height={300}
              style={{ objectFit: "contain", position: "relative" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", maxWidth: 880 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <span style={{ width: 28, height: 2, background: "#E0282E" }} />
              <span
                style={{
                  color: "#E0282E",
                  fontSize: 13,
                  letterSpacing: 4,
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                {article.category}
              </span>
            </div>
            <h1
              style={{
                color: "#F5F5F7",
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: -1.4,
                margin: 0,
                textAlign: "center",
                display: "flex",
              }}
            >
              {article.title}
            </h1>
          </div>
        </div>

        {/* Bottom: byline */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.10)",
            paddingTop: 20,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                background: "linear-gradient(135deg, #1E1E2A, #16161F)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#F5F5F7",
                fontSize: 13,
                fontWeight: 600,
                border: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              {article.author.initials}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#F5F5F7", fontSize: 17, fontWeight: 500 }}>
                {article.author.name}
              </span>
              <span
                style={{
                  color: "#71717A",
                  fontSize: 12,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  marginTop: 4,
                }}
              >
                {article.author.role}
              </span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <span style={{ color: "#A1A1AA", fontSize: 14 }}>{formatDate(article.publishedAt)}</span>
            <span
              style={{
                color: "#71717A",
                fontSize: 12,
                letterSpacing: 1,
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              {article.readTime}
            </span>
          </div>
        </div>
      </div>
    ),
    { width: 1080, height: 1080 }
  );
}
