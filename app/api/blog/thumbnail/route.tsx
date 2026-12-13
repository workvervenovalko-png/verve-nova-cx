import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawTitle =
    searchParams.get("title") ||
    "Managed Customer Support & BPO Pods in Noida, Delhi NCR";
  const tag = searchParams.get("tag") || "Noida BPO";

  const title = rawTitle.length > 88 ? `${rawTitle.slice(0, 85)}...` : rawTitle;
  const normalizedTag = tag.toLowerCase();

  let accent = "#0088ff";
  let secondaryAccent = "#7c3aed";
  let badgeBg = "#eff6ff";
  let badgeText = "#1d4ed8";

  if (normalizedTag.includes("d2c") || normalizedTag.includes("commerce")) {
    accent = "#2563eb";
    secondaryAccent = "#7c3aed";
    badgeBg = "#eef2ff";
    badgeText = "#4338ca";
  } else if (normalizedTag.includes("tech") || normalizedTag.includes("l1")) {
    accent = "#0088ff";
    secondaryAccent = "#2563eb";
    badgeBg = "#f0f9ff";
    badgeText = "#0369a1";
  } else if (normalizedTag.includes("white") || normalizedTag.includes("pod")) {
    accent = "#7c3aed";
    secondaryAccent = "#2563eb";
    badgeBg = "#f5f3ff";
    badgeText = "#6d28d9";
  } else if (normalizedTag.includes("back")) {
    accent = "#0ea5e9";
    secondaryAccent = "#6366f1";
    badgeBg = "#ecfeff";
    badgeText = "#0e7490";
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#fafafc",
          backgroundImage:
            "radial-gradient(circle at 86% 14%, rgba(124,58,237,0.12) 0%, transparent 44%), radial-gradient(circle at 12% 88%, rgba(0,136,255,0.14) 0%, transparent 46%)",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: `linear-gradient(135deg, ${accent}, ${secondaryAccent})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "20px",
                fontWeight: 900,
              }}
            >
              CX
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#111114",
                  letterSpacing: "-0.02em",
                }}
              >
                vervenova.cx
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#686a73",
                  letterSpacing: "0.14em",
                }}
              >
                VERVE NOVA CX &amp; BPO · NOIDA, INDIA
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: badgeBg,
              color: badgeText,
              fontSize: "15px",
              fontWeight: 700,
              border: `1px solid ${accent}33`,
            }}
          >
            {tag.toUpperCase()}
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1040px",
          }}
        >
          <div
            style={{
              width: "84px",
              height: "6px",
              borderRadius: "999px",
              background: `linear-gradient(90deg, ${accent}, ${secondaryAccent})`,
            }}
          />
          <div
            style={{
              fontSize: title.length > 62 ? "44px" : "52px",
              fontWeight: 800,
              color: "#111114",
              lineHeight: 1.14,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
        </div>

        {/* Footer Metadata */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(17,17,20,0.08)",
            paddingTop: "24px",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#4c4e57",
            }}
          >
            cx.vervenovatech.com/blog
          </span>
          <span
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#686a73",
              letterSpacing: "0.08em",
            }}
          >
            OMNICHANNEL CX · VOICE · WHATSAPP · TECH SUPPORT
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
