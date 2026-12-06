import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { PostHogProvider } from "@/components/analytics/PostHogProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141917",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://reos.ar"),
  title: "REOS — POS Offline-First y Facturación ARCA en Argentina",
  description:
    "Cobra en segundos, factura en ARCA con contingencia automática, lee balanzas y controla tu stock aunque se corte internet.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "REOS",
    url: "/",
    title: "REOS — POS Offline-First y Facturación ARCA en Argentina",
    description:
      "Cobra en segundos, factura en ARCA con contingencia automática, lee balanzas y controla tu stock aunque se corte internet.",
  },
  twitter: {
    card: "summary_large_image",
    title: "REOS — POS Offline-First y Facturación ARCA en Argentina",
    description:
      "Cobra en segundos, factura en ARCA con contingencia automática, lee balanzas y controla tu stock aunque se corte internet.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/15 selection:text-foreground">
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
