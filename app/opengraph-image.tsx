import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Rosen Bridge: cross-chain asset transfers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 96, background: "#120d16", color: "#f4eef6" }}>
        <div style={{ display: "flex", fontSize: 32, letterSpacing: 8, color: "#dd704f" }}>ROSEN BRIDGE</div>
        <div style={{ display: "flex", fontSize: 76, marginTop: 32 }}>Move assets across chains, verified twice.</div>
      </div>
    ),
    size,
  );
}
