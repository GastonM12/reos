import { FAQ_ITEMS } from "@/lib/funnel-variants";

const BASE_URL = "https://reos.ar";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "REOS",
    url: BASE_URL,
    logo: `${BASE_URL}/icon`,
    description:
      "Sistema de punto de venta offline-first y facturación electrónica ARCA para comercios de cercanía en Argentina.",
  };
}

export function buildSoftwareApplicationSchema(options?: {
  url?: string;
  description?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "REOS",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows",
    inLanguage: "es-AR",
    url: options?.url ?? BASE_URL,
    description:
      options?.description ??
      "Punto de venta offline-first con facturación electrónica ARCA, lectura de balanzas, control de stock y panel móvil PWA para comercios en Argentina.",
    featureList: [
      "Punto de venta offline-first con base de datos local y sincronización automática",
      "Facturación electrónica ARCA (Facturas A, B, C y Notas de Crédito) con contingencia de hasta 5 días",
      "Lectura de etiquetas de balanza EAN-13 e integración con balanzas Kretz, Systel y Toledo",
      "Desposte de medias reses, elaborados con recetas y control de vencimientos",
      "Pagos combinados con Mercado Pago QR, cuenta corriente con límite y panel móvil PWA",
    ],
    publisher: {
      "@type": "Organization",
      name: "REOS",
      url: BASE_URL,
      logo: `${BASE_URL}/icon`,
    },
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
