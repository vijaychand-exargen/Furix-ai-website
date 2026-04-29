import { NextResponse } from "next/server";
import { getArticle, formatDate } from "@/lib/blog";
import type { Article, Block } from "@/lib/blog";

export const runtime = "nodejs";

interface Ctx {
  params: Promise<{ slug: string }>;
}

export async function GET(_req: Request, ctx: Ctx) {
  const { slug } = await ctx.params;
  const article = getArticle(slug);
  if (!article) return new Response("Not found", { status: 404 });

  const html = renderEmail(article);
  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}

/**
 * Email-safe HTML for Furix Feed newsletter.
 * Inline styles only. Table-based layout for Outlook compatibility.
 */
function renderEmail(article: Article): string {
  const url = `https://furix.ai/resources/blogs/${article.slug}`;
  const ogImage = `https://furix.ai/resources/blogs/${article.slug}/opengraph-image`;
  const bodyHTML = article.body.map(renderBlock).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(article.title)} — Furix Feed</title>
<style>
  body { margin: 0; padding: 0; background: #050508; }
  table { border-collapse: collapse; }
  img { display: block; border: 0; }
  a { text-decoration: none; }
  @media (max-width: 620px) {
    .container { width: 100% !important; }
    .px { padding-left: 24px !important; padding-right: 24px !important; }
    .h1 { font-size: 28px !important; line-height: 1.15 !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#050508;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#F5F5F7;">

<!-- Preheader (hidden) -->
<div style="display:none;visibility:hidden;opacity:0;color:transparent;height:0;width:0;font-size:0;line-height:0;overflow:hidden;mso-hide:all;">
  ${esc(article.description)}
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#050508;">
  <tr>
    <td align="center" style="padding: 32px 16px;">

      <!-- Top hairline -->
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" class="container" style="width:600px;max-width:100%;">
        <tr>
          <td style="height:2px;background:linear-gradient(to right, transparent, #E0282E, transparent);font-size:0;line-height:0;">&nbsp;</td>
        </tr>
      </table>

      <!-- Card -->
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" class="container" style="width:600px;max-width:100%;background:#0A0A0F;border:1px solid rgba(255,255,255,0.08);border-top:none;">

        <!-- Brand header -->
        <tr>
          <td class="px" style="padding:32px 40px 20px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="vertical-align:middle;">
                  <span style="display:inline-block;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:14px;letter-spacing:4px;color:#F5F5F7;font-weight:700;text-transform:uppercase;">FURI<span style="color:#E0282E;">X</span></span>
                  <span style="display:inline-block;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:11px;letter-spacing:5px;color:#E0282E;font-weight:600;text-transform:uppercase;margin-left:6px;">/ FEED</span>
                </td>
                <td align="right" style="vertical-align:middle;">
                  <span style="display:inline-block;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:2px;color:#A1A1AA;text-transform:uppercase;border:1px solid rgba(255,255,255,0.10);padding:5px 9px;border-radius:4px;margin-right:6px;">${esc(article.classification ?? "TLP:CLEAR")}</span>
                  <span style="display:inline-block;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:2px;color:#E0282E;text-transform:uppercase;border:1px solid rgba(224,40,46,0.40);background:rgba(224,40,46,0.06);padding:5px 9px;border-radius:4px;">${esc(article.intelCode ?? "")}</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Hero image -->
        <tr>
          <td style="padding:0;">
            <a href="${url}" target="_blank">
              <img src="${ogImage}" width="600" alt="${esc(article.title)}" style="display:block;width:100%;height:auto;border:0;" />
            </a>
          </td>
        </tr>

        <!-- Article header -->
        <tr>
          <td class="px" style="padding:36px 40px 0;">
            <p style="margin:0;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:11px;letter-spacing:3px;color:#E0282E;text-transform:uppercase;font-weight:600;">
              ${esc(article.category)}
            </p>
            <h1 class="h1" style="margin:14px 0 0;font-size:32px;line-height:1.15;letter-spacing:-0.6px;color:#F5F5F7;font-weight:700;">
              ${esc(article.title)}
            </h1>
            <p style="margin:20px 0 0;font-size:16px;line-height:1.6;color:#A1A1AA;">
              ${esc(article.description)}
            </p>
          </td>
        </tr>

        <!-- Byline -->
        <tr>
          <td class="px" style="padding:24px 40px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid rgba(255,255,255,0.10);border-bottom:1px solid rgba(255,255,255,0.10);">
              <tr>
                <td style="padding:16px 0;vertical-align:middle;">
                  <table role="presentation" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="vertical-align:middle;padding-right:12px;">
                        <div style="width:40px;height:40px;border-radius:20px;background:#16161F;border:1px solid rgba(255,255,255,0.10);text-align:center;line-height:40px;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:13px;font-weight:600;color:#F5F5F7;">
                          ${esc(article.author.initials)}
                        </div>
                      </td>
                      <td style="vertical-align:middle;">
                        <p style="margin:0;font-size:14px;color:#F5F5F7;font-weight:500;">${esc(article.author.name)}</p>
                        <p style="margin:2px 0 0;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:1.5px;color:#71717A;text-transform:uppercase;">${esc(article.author.role)}</p>
                      </td>
                    </tr>
                  </table>
                </td>
                <td align="right" style="padding:16px 0;vertical-align:middle;">
                  <p style="margin:0;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:11px;color:#A1A1AA;letter-spacing:1px;">${esc(formatDate(article.publishedAt))}</p>
                  <p style="margin:2px 0 0;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:1.5px;color:#71717A;text-transform:uppercase;">${esc(article.readTime)}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td class="px" style="padding:8px 40px 24px;color:#A1A1AA;font-size:15px;line-height:1.7;">
            ${bodyHTML}
          </td>
        </tr>

        <!-- CTA -->
        <tr>
          <td class="px" style="padding:8px 40px 36px;text-align:center;">
            <a href="${url}" target="_blank" style="display:inline-block;background:#E0282E;color:#FFFFFF;font-size:14px;font-weight:600;letter-spacing:0.5px;padding:14px 28px;border-radius:6px;font-family:-apple-system,'Segoe UI',sans-serif;">
              Read full report on furix.ai →
            </a>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td class="px" style="padding:28px 40px 40px;border-top:1px solid rgba(255,255,255,0.08);">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="vertical-align:top;">
                  <p style="margin:0;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:11px;letter-spacing:3px;color:#F5F5F7;font-weight:600;text-transform:uppercase;">FURI<span style="color:#E0282E;">X</span> <span style="color:#E0282E;">/ FEED</span></p>
                  <p style="margin:8px 0 0;font-size:12px;color:#71717A;line-height:1.6;">
                    The threat-intel feed from Furix.<br/>
                    Live CVEs, attribution, detection engineering.
                  </p>
                </td>
                <td align="right" style="vertical-align:top;">
                  <a href="https://furix.ai/resources/blogs" style="font-size:12px;color:#A1A1AA;margin-left:14px;">Archive</a>
                  <br/>
                  <a href="https://furix.ai/unsubscribe" style="font-size:11px;color:#71717A;margin-left:14px;">Unsubscribe</a>
                </td>
              </tr>
              <tr>
                <td colspan="2" style="padding-top:24px;font-size:11px;color:#52525B;line-height:1.6;">
                  &copy; ${new Date().getFullYear()} Furix AI, Inc. ·
                  <a href="https://furix.ai/terms" style="color:#71717A;">Terms</a> ·
                  <a href="https://furix.ai/privacy" style="color:#71717A;">Privacy</a> ·
                  <a href="mailto:hello@furix.ai" style="color:#71717A;">hello@furix.ai</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

      </table>

    </td>
  </tr>
</table>
</body>
</html>`;
}

function renderBlock(block: Block): string {
  switch (block.type) {
    case "p":
      return `<p style="margin:0 0 18px;font-size:15px;line-height:1.7;color:#A1A1AA;">${esc(block.text)}</p>`;
    case "h2":
      return `<h2 style="margin:32px 0 14px;font-size:22px;line-height:1.25;color:#F5F5F7;font-weight:700;letter-spacing:-0.3px;">${esc(block.text)}</h2>`;
    case "h3":
      return `<h3 style="margin:28px 0 12px;font-size:18px;line-height:1.3;color:#F5F5F7;font-weight:600;letter-spacing:-0.2px;">${esc(block.text)}</h3>`;
    case "figure":
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;"><tr><td><img src="${block.src}" alt="${esc(block.alt)}" width="520" style="display:block;width:100%;max-width:520px;height:auto;border:1px solid rgba(255,255,255,0.06);border-radius:6px;" /></td></tr>${
        block.caption
          ? `<tr><td style="padding-top:8px;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:1px;color:#71717A;text-transform:uppercase;line-height:1.5;">${esc(block.caption)}</td></tr>`
          : ""
      }</table>`;
    case "pullquote":
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;border-left:3px solid #E0282E;"><tr><td style="padding:12px 0 12px 18px;"><p style="margin:0;font-size:18px;line-height:1.4;color:#F5F5F7;font-weight:500;font-style:italic;">"${esc(block.text)}"</p><p style="margin:12px 0 0;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:11px;letter-spacing:2px;color:#E0282E;text-transform:uppercase;">— ${esc(block.attribution)}</p></td></tr></table>`;
    case "actions":
      return `<ol style="margin:20px 0;padding:0;list-style:none;">${block.items
        .map(
          (item, i) => `
        <li style="margin-bottom:10px;background:#11111A;border:1px solid rgba(255,255,255,0.06);border-radius:6px;padding:14px 16px;">
          <span style="display:inline-block;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:18px;color:#E0282E;font-weight:600;margin-right:12px;vertical-align:top;">${String(i + 1).padStart(2, "0")}</span>
          <span style="display:inline-block;font-size:14px;line-height:1.55;color:#F5F5F7;width:calc(100% - 50px);vertical-align:top;">${esc(item)}</span>
        </li>`
        )
        .join("")}</ol>`;
    case "callout": {
      const tone = block.tone;
      const colors =
        tone === "critical"
          ? { bar: "#E0282E", color: "#FF3D43", bg: "rgba(224,40,46,0.06)" }
          : tone === "warning"
          ? { bar: "#F59E0B", color: "#F59E0B", bg: "rgba(245,158,11,0.06)" }
          : { bar: "#7C8CFF", color: "#7C8CFF", bg: "rgba(124,140,255,0.06)" };
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;"><tr><td style="background:${colors.bg};border:1px solid ${colors.bar}50;border-left:4px solid ${colors.bar};padding:14px 18px;border-radius:4px;">${
        block.title
          ? `<p style="margin:0 0 6px;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:11px;letter-spacing:2px;color:${colors.color};text-transform:uppercase;">${esc(block.title)}</p>`
          : ""
      }<p style="margin:0;font-size:14px;line-height:1.55;color:#F5F5F7;">${esc(block.text)}</p></td></tr></table>`;
    }
    case "note":
      return `<p style="margin:18px 0;padding:14px 16px;border:1px dashed rgba(255,255,255,0.10);background:rgba(17,17,26,0.6);border-radius:6px;font-size:13px;line-height:1.6;color:#A1A1AA;"><span style="font-family:'SF Mono',Menlo,Consolas,monospace;font-size:10px;letter-spacing:2px;color:#E0282E;text-transform:uppercase;font-weight:600;margin-right:8px;">SUBSCRIBER</span>${esc(block.text)}</p>`;
    default:
      return "";
  }
}

function esc(s: string | undefined): string {
  if (!s) return "";
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
