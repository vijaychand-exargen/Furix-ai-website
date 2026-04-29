import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Furix Feed — the security newsletter";

export default async function OGImage() {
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
              "radial-gradient(ellipse 70% 100% at 50% 100%, rgba(224,40,46,0.30), transparent 65%)",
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

        {/* Corners */}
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

        {/* Layout */}
        <div style={{ display: "flex", width: "100%", flex: 1, position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              justifyContent: "space-between",
              paddingRight: 40,
            }}
          >
            {/* Stamp */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <img src={logoSrc} width={56} height={56} style={{ objectFit: "contain" }} />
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

            {/* Big headline */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                <span style={{ width: 32, height: 2, background: "#E0282E" }} />
                <span
                  style={{
                    color: "#E0282E",
                    fontSize: 14,
                    letterSpacing: 4,
                    textTransform: "uppercase",
                    fontWeight: 600,
                  }}
                >
                  Security Newsletter
                </span>
              </div>
              <h1
                style={{
                  color: "#F5F5F7",
                  fontSize: 80,
                  fontWeight: 700,
                  lineHeight: 1.04,
                  letterSpacing: -2,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span>The security feed</span>
                <span style={{ color: "#A1A1AA" }}>for teams that don&apos;t sleep.</span>
              </h1>
            </div>

            {/* Footer */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid rgba(255,255,255,0.10)",
                paddingTop: 22,
              }}
            >
              <span
                style={{
                  color: "#A1A1AA",
                  fontSize: 16,
                  letterSpacing: 1,
                }}
              >
                furix.ai/resources/blogs
              </span>
              <span
                style={{
                  color: "#71717A",
                  fontSize: 13,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Live · Real-time
              </span>
            </div>
          </div>

          {/* Logo anchor */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 380,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: -40,
                background:
                  "radial-gradient(circle, rgba(224,40,46,0.50) 0%, transparent 60%)",
                display: "flex",
              }}
            />
            <img
              src={logoSrc}
              width={360}
              height={360}
              style={{ objectFit: "contain", position: "relative" }}
            />
          </div>
        </div>
      </div>
    ),
    size
  );
}
