import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "REOS — Punto de venta offline-first y facturación ARCA",
    short_name: "REOS",
    description:
      "Sistema de mostrador offline-first con facturación electrónica ARCA, lectura de balanzas, control de stock y panel móvil para comercios en Argentina.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#141917",
    lang: "es-AR",
    icons: [
      {
        src: "/icon",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/logo-reos.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
