import { ImageResponse } from "next/og";
import {
  COLOR_FONDO_ICONO,
  COLOR_MARCA,
  LOGO_DIAGONAL,
  LOGO_GROSOR,
  LOGO_TRAZOS,
  LOGO_VIEWBOX,
} from "@/lib/brand-logo";

export const alt =
  "REOS — Punto de venta offline-first y facturación ARCA para comercios en Argentina";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141917",
          color: "#faf8f4",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                backgroundColor: COLOR_FONDO_ICONO,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="42" height="42" viewBox={LOGO_VIEWBOX}>
                {LOGO_TRAZOS.map((d) => (
                  <path
                    key={d}
                    d={d}
                    fill="none"
                    stroke={COLOR_MARCA}
                    strokeWidth={LOGO_GROSOR}
                  />
                ))}
                <polygon points={LOGO_DIAGONAL} fill={COLOR_MARCA} />
              </svg>
            </div>
            <div
              style={{
                fontSize: "34px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              REOS
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "9999px",
              backgroundColor: "#1e2e26",
              color: "#7ee2b8",
              padding: "10px 22px",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            Offline-First · ARCA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              maxWidth: "980px",
            }}
          >
            Cobra en segundos, factura en ARCA y controla tu stock sin depender de internet.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#c7c4bc",
              lineHeight: 1.4,
              maxWidth: "920px",
            }}
          >
            POS para carnicerías, almacenes, verdulerías y comercios de cercanía en Argentina.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2b332f",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#c7c4bc",
          }}
        >
          <div>Balanzas Kretz / Systel / Toledo · Contingencia ARCA 5 días · PWA</div>
          <div style={{ color: "#faf8f4", fontWeight: 700 }}>reos.ar</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
