import type { Metadata } from "next";
import { FunnelLanding } from "@/components/landing/FunnelLanding";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildSoftwareApplicationSchema,
} from "@/components/seo/JsonLd";
import { FUNNEL_VARIANTS } from "@/lib/funnel-variants";
import { obtenerPlanesPublicosServer } from "@/lib/planes-server";

const variant = FUNNEL_VARIANTS.almacenes;

export const metadata: Metadata = {
  title: variant.metaTitle,
  description: variant.metaDescription,
  alternates: {
    canonical: variant.path,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "REOS",
    url: variant.path,
    title: variant.metaTitle,
    description: variant.metaDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: variant.metaTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: variant.metaTitle,
    description: variant.metaDescription,
    images: ["/opengraph-image"],
  },
};

export default async function AlmacenesPage() {
  const planesIniciales = await obtenerPlanesPublicosServer();

  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildSoftwareApplicationSchema({
          url: "https://reos.ar/almacenes",
          description: variant.metaDescription,
        })}
      />
      <JsonLd data={buildFaqSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Inicio", url: "https://reos.ar" },
          { name: "Almacenes", url: "https://reos.ar/almacenes" },
        ])}
      />
      <FunnelLanding variant={variant} planesIniciales={planesIniciales} />
    </>
  );
}

