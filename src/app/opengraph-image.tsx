import BrandMark from "@/components/BrandMark";
import { ImageResponse } from "next/og";

export const alt = "7Mountain Poker – dein Turnier-Timer für Homegames";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        background: "#080e18",
        color: "white",
        width: "100%",
        height: "100%",
        alignItems: "center",
        padding: "60px",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 550 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 35, marginBottom: 48 }}>
          <BrandMark color="#32daa0" />
          <span>7Mountain</span>
          <span style={{ color: "#32daa0" }}>Poker</span>
        </div>
        <div style={{ fontWeight: 700, fontSize: 61 }}>Dein Pokerturnier.</div>
        <div style={{ fontWeight: 700, fontSize: 61, color: "#32daa0" }}>Deine Regeln.</div>
        <div style={{ fontSize: 27, marginTop: 50 }}>Kostenlos und ohne Anmeldung</div>
      </div>
      <div
        style={{
          display: "flex",
          width: 475,
          padding: 44,
          background: "#111b2b",
          borderRadius: 32,
          border: "2px solid #293447",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <div style={{ color: "#32daa0", fontSize: 27 }}>LEVEL 4</div>
        <div style={{ fontSize: 125, fontWeight: 700 }}>09:44</div>
        <div
          style={{
            height: 6,
            width: 365,
            background: "#32daa0",
            borderRadius: 4,
            margin: "15px 0 25px",
          }}
        />
        <div style={{ fontSize: 33 }}>Blinds 100 / 200</div>
      </div>
    </div>,
    size,
  );
}
