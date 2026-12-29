import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "DevStudio — diseño y desarrollo web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px",
          color: "#F4F5FA",
          background: "radial-gradient(circle at 78% 28%, rgba(129,92,255,.35), transparent 32%), radial-gradient(circle at 84% 68%, rgba(0,200,255,.16), transparent 28%), #090B12",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, letterSpacing: 5, color: "#A5AABD" }}>
          <div style={{ width: 42, height: 42, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(0,200,255,.6)", borderRadius: 14, color: "#00C8FF", fontSize: 23, fontWeight: 700 }}>D</div>
          ESTUDIO DIGITAL · DISEÑO Y DESARROLLO WEB
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 830 }}>
          <div style={{ fontSize: 76, lineHeight: 1.04, fontWeight: 700, letterSpacing: -4 }}>Tu idea. Nuestra tecnología.</div>
          <div style={{ fontSize: 72, lineHeight: 1.04, fontWeight: 700, letterSpacing: -3, color: "#00C8FF" }}>Una experiencia digital.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#A5AABD" }}>
          <span>DEVSTUDIO</span>
          <span style={{ color: "#B7FF54" }}>DISEÑO · TECNOLOGÍA · INNOVACIÓN</span>
        </div>
      </div>
    ),
    size,
  );
}
