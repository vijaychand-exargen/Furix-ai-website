import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";
import { getArticle, formatDate } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Furix Feed — security newsletter";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function OGImage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);

  // Load transparent logo PNG so it composites onto the dark canvas
  const logoBuffer = await readFile(
    join(process.cwd(), "public", "furix-logo-2026.png")
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  if (!article) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0A0A0F",
            color: "#F5F5F7",
            fontSize: 48,
          }}
        >
          Furix Feed
        </div>
      ),
      size
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0A0A0F",
          padding: 60,
          fontFamily: "system-ui",
        }}
      >
        {/* Red atmosphere */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 100% at 100% 60%, rgba(224,40,46,0.32), transparent 60%)",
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
              "linear-gradient(to right, transparent, rgba(224,40,46,0.5), transparent)",
          }}
        />
        {/* Corner brackets */}
        <Bracket pos="tl" />
        <Bracket pos="tr" />
        <Bracket pos="bl" />
        <Bracket pos="br" />

        {/* Layout */}
        <div
          style={{
            display: "flex",
            width: "100%",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* LEFT: text column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              maxWidth: 760,
              justifyContent: "space-between",
              paddingRight: 30,
            }}
          >
            {/* Stamp */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <img
                src={logoSrc}
                width={56}
                height={56}
                style={{ objectFit: "contain" }}
              />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    color: "#F5F5F7",
                    fontSize: 18,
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
                    fontSize: 13,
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

            {/* Title block */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 18,
                }}
              >
                <span
                  style={{
                    width: 32,
                    height: 2,
                    background: "#E0282E",
                  }}
                />
                <span
                  style={{
                    color: "#E0282E",
                    fontSize: 14,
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
                  fontSize: 56,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: -1.4,
                  margin: 0,
                  display: "flex",
                }}
              >
                {article.title}
              </h1>
            </div>

            {/* Byline */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(255,255,255,0.10)",
                paddingTop: 22,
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
                  <span
                    style={{
                      color: "#F5F5F7",
                      fontSize: 17,
                      fontWeight: 500,
                    }}
                  >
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
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                }}
              >
                <span
                  style={{
                    color: "#A1A1AA",
                    fontSize: 14,
                    letterSpacing: 1,
                  }}
                >
                  {formatDate(article.publishedAt)}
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
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: logo anchor */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 360,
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
              width={320}
              height={320}
              style={{ objectFit: "contain", position: "relative" }}
            />
          </div>
        </div>

        {/* Top-right meta chips */}
        {article.intelCode && (
          <div
            style={{
              position: "absolute",
              top: 60,
              right: 60,
              display: "flex",
              gap: 8,
              fontFamily: "ui-monospace, monospace",
            }}
          >
            {article.classification && (
              <span
                style={{
                  fontSize: 12,
                  padding: "6px 10px",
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
            <span
              style={{
                fontSize: 12,
                padding: "6px 10px",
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
          </div>
        )}
      </div>
    ),
    size
  );
}

function Bracket({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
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
}
