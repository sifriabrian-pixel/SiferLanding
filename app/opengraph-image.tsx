import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Sifer | Agentes de IA de WhatsApp para inmobiliarias";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen para compartir: logo + H1 del hero sobre navy, con la línea del "hilo del lead".
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0D1B2A",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", left: 56, top: 90, bottom: 90, width: 4, background: "#2762EA", borderRadius: 4 }} />
        <div style={{ display: "flex", fontSize: 52, fontWeight: 800, letterSpacing: -2 }}>
          <span>Si</span>
          <span style={{ color: "#4A7EF5" }}>fer</span>
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 22, letterSpacing: 4, color: "#4A7EF5", fontWeight: 700 }}>
          AGENTES DE IA DE WHATSAPP PARA INMOBILIARIAS
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 44, fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1000 }}>
          <span>Tus leads ya llegan.</span>
          <span style={{ color: "#4A7EF5" }}>Sifer hace que ninguno se pierda.</span>
        </div>
      </div>
    ),
    size,
  );
}
