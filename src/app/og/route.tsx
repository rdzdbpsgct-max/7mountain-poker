import { ImageResponse } from "next/og";

export const runtime = "edge";

const SIZE = { width: 1200, height: 630 };

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") || "Kostenloser Poker Turnier Timer").slice(0, 110);
  const eyebrow = (searchParams.get("eyebrow") || "").slice(0, 40);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(120% 90% at 50% -10%, #16283500 0%, #080e18 60%), linear-gradient(135deg, #080e18 0%, #15232f 55%, #080e18 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Emerald glow */}
        <div
          style={{
            position: "absolute",
            width: "760px",
            height: "760px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(16,185,129,0.16) 0%, transparent 70%)",
            top: "-280px",
            right: "-120px",
          }}
        />
        {/* Decorative suits */}
        <div
          style={{
            position: "absolute",
            bottom: "-40px",
            left: "40px",
            fontSize: "260px",
            color: "rgba(16,185,129,0.05)",
            display: "flex",
          }}
        >
          ♠
        </div>

        {/* Top: brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "30px", fontWeight: 700, color: "#f2f7f4" }}>
          <span style={{ color: "#f2f7f4" }}>♠ ♥</span>
          <span>7Mountain Poker</span>
          <span style={{ color: "#f2f7f4" }}>♦ ♣</span>
        </div>

        {/* Middle: eyebrow + title */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {eyebrow ? (
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                padding: "8px 20px",
                borderRadius: "999px",
                background: "rgba(16,185,129,0.12)",
                border: "1px solid rgba(16,185,129,0.3)",
                color: "#34d399",
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "24px",
              }}
            >
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              display: "flex",
              fontSize: title.length > 55 ? "60px" : "76px",
              fontWeight: 800,
              color: "#f2f7f4",
              lineHeight: 1.1,
              maxWidth: "1000px",
              letterSpacing: "-1.5px",
            }}
          >
            {title}
          </div>
        </div>

        {/* Bottom: meta */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", color: "#34d399", fontSize: "24px", fontWeight: 600 }}>
          <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#10b981" }} />
          7mountain-poker.vercel.app · Kostenlos & ohne Anmeldung
        </div>
      </div>
    ),
    SIZE,
  );
}
