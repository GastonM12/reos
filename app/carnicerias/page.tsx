import type { Metadata } from "next";
import { FunnelLanding } from "@/components/landing/FunnelLanding";
import { FUNNEL_VARIANTS } from "@/lib/funnel-variants";

const variant = FUNNEL_VARIANTS.carnicerias;

export const metadata: Metadata = {
  title: variant.metaTitle,
  description: variant.metaDescription,
};

export default function CarniceriasPage() {
  return <FunnelLanding variant={variant} />;
}

