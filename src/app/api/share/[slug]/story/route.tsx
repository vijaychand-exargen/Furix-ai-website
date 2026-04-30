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
          padding: 80,
          fontFamily: "system-ui",
        }}
      >
        {/* Atmosphere — strong red glow at upper-middle */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 50% at 50% 35%, rgba(224,40,46,0.34), transparent 60%)",
          }}
        />
        {/* Top hairline */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background:
              "linear-gradient(to right, transparent, rgba(224,40,46,0.7), transparent)",
          }}
        />
        {/* Bottom hairline */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            background:
              "linear-gradient(to right, transparent, rgba(224,40,46,0.5), transparent)",
          }}
        />

        {/* Top: stamp */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            zIndex: 1,
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={logoSrc} width={64} height={64} style={{ objectFit: "contain" }} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  color: "#F5F5F7",
                  fontSize: 22,
                  letterSpacing: 5,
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
                  fontSize: 16,
                  letterSpacing: 6,
                  textTransform: "uppercase",
                  marginTop: 4,
                  fontWeight: 600,
                }}
              >
                / FEED
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 8, fontFamily: "ui-monospace, monospace" }}>
            {article.classification && (
              <span
                style={{
                  fontSize: 13,
                  padding: "7px 12px",
                  borderRadius: 4,
                  border: "1px solid rgba(255,255,255,0.10)",
                  color: "#A1A1AA",
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                {article.classification}
              </span>
            )}
            {article.intelCode && (
              <span
                style={{
                  fontSize: 13,
                  padding: "7px 12px",
                  borderRadius: 4,
                  border: "1px solid rgba(224,40,46,0.40)",
                  background: "rgba(224,40,46,0.06)",
                  color: "#E0282E",
                  letterSpacing: 2,
                  textTransform: "uppercase",
                }}
              >
                {article.intelCode}
              </span>
            )}
          </div>
        </div>

        {/* Eagle anchor */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 80,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -60,
              background:
                "radial-gradient(circle, rgba(224,40,46,0.55) 0%, transparent 60%)",
              display: "flex",
            }}
          />
          <img
            src={logoSrc}
            width={500}
            height={500}
            style={{ objectFit: "contain", position: "relative" }}
          />
        </div>

        {/* Center: title */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 1,
            paddingTop: 40,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
            <span style={{ width: 36, height: 2, background: "#E0282E" }} />
            <span
              style={{
                color: "#E0282E",
                fontSize: 18,
                letterSpacing: 5,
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
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1.6,
              margin: 0,
              textAlign: "center",
              maxWidth: 880,
              display: "flex",
            }}
          >
            {article.title}
          </h1>
        </div>

        {/* Bottom: byline + CTA */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              borderTop: "1px solid rgba(255,255,255,0.10)",
              paddingTop: 24,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                background: "linear-gradient(135deg, #1E1E2A, #16161F)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#F5F5F7",
                fontSize: 18,
                fontWeight: 600,
                border: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              {article.author.initials}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ color: "#F5F5F7", fontSize: 22, fontWeight: 500 }}>
                {article.author.name}
              </span>
              <span
                style={{
                  color: "#71717A",
                  fontSize: 14,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  marginTop: 4,
                }}
              >
                {article.author.role} · {formatDate(article.publishedAt)}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 24px",
              borderRadius: 999,
              background: "#E0282E",
              color: "#FFFFFF",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: "uppercase",
              fontFamily: "ui-monospace, monospace",
            }}
          >
            Read at furix.ai →
          </div>
        </div>
      </div>
    ),
    { width: 1080, height: 1920 }
  );
}
