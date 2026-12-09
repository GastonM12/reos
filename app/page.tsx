import type { Metadata } from "next";
import { FunnelLanding } from "@/components/landing/FunnelLanding";
import {
  JsonLd,
  buildFaqSchema,
  buildOrganizationSchema,
  buildSoftwareApplicationSchema,
} from "@/components/seo/JsonLd";
import { FUNNEL_VARIANTS } from "@/lib/funnel-variants";
import { obtenerPlanesPublicosServer } from "@/lib/planes-server";

const variant = FUNNEL_VARIANTS.general;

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
  },
  twitter: {
    card: "summary_large_image",
    title: variant.metaTitle,
    description: variant.metaDescription,
  },
};

export default async function HomePage() {
  const planesIniciales = await obtenerPlanesPublicosServer();

  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildSoftwareApplicationSchema({
          url: "https://reos.ar",
          description: variant.metaDescription,
        })}
      />
      <JsonLd data={buildFaqSchema()} />
      <FunnelLanding variant={variant} planesIniciales={planesIniciales} />
    </>
  );
}
