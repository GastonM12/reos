import { ImageResponse } from "next/og";
import {
  COLOR_FONDO_ICONO,
  COLOR_MARCA,
  LOGO_DIAGONAL,
  LOGO_GROSOR,
  LOGO_TRAZOS,
  LOGO_VIEWBOX,
} from "./brand-logo";

/**
 * Generates the official REOS PNG icon (terracotta isotipo on cream tile)
 * for favicon, app icon, and Apple touch icon.
 */
export function generarIconoMarca(size: number, maskable = false) {
  const logoSize = Math.round(size * (maskable ? 0.62 : 0.74));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: COLOR_FONDO_ICONO,
          borderRadius: maskable ? 0 : Math.round(size * 0.225),
        }}
      >
        <svg width={logoSize} height={logoSize} viewBox={LOGO_VIEWBOX}>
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
    ),
    { width: size, height: size }
  );
}
