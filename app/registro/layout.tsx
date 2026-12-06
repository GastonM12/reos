import type { Metadata } from "next";

const registroTitle = "Activá tu comercio en REOS — Registro y suscripción";
const registroDescription =
  "Completá los datos de tu comercio para activar tu suscripción de REOS y comenzar a configurar tu punto de venta y facturación ARCA.";

export const metadata: Metadata = {
  title: registroTitle,
  description: registroDescription,
  alternates: {
    canonical: "/registro",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "REOS",
    url: "/registro",
    title: registroTitle,
    description: registroDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "REOS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: registroTitle,
    description: registroDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegistroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
