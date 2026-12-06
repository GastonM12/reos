"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

interface PlanPublico {
  id: string;
  codigo: string;
  nombre: string;
  precio_mensual: number;
}

const PLANES_FALLBACK: PlanPublico[] = [
  {
    id: "basico",
    codigo: "basico",
    nombre: "Plan Básico",
    precio_mensual: 0,
  },
  {
    id: "pro",
    codigo: "pro",
    nombre: "Plan Pro",
    precio_mensual: 0,
  },
];

const BENEFICIOS_POR_PLAN: Record<string, string[]> = {
  basico: [
    "POS Offline-First + facturación ARCA",
    "Catálogo por rubro y stock",
    "Onboarding guiado y soporte por WhatsApp",
  ],
  pro: [
    "Todo lo del Plan Básico",
    "Desposte, rendimiento de medias reses y elaborados",
    "Proveedores, vencimientos, Mercado Pago QR y WhatsApp bot",
  ],
};

export function SeccionPlanes() {
  const [planes, setPlanes] = useState<PlanPublico[]>(PLANES_FALLBACK);

  useEffect(() => {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL ||
      (process.env.NODE_ENV === "development" ? "http://localhost:4000" : "");
    if (!apiUrl) return;
    fetch(`${apiUrl.replace(/\/$/, "")}/publico/planes`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.planes) && data.planes.length > 0) {
          setPlanes(data.planes);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section id="planes" className="scroll-mt-20 border-y border-border bg-surface/60 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
            Suscripción mensual automática
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Elegí tu plan y activá tu local hoy mismo
          </h2>
          <p className="text-sm sm:text-base text-muted">
            Pagás con Mercado Pago y pasás directo al asistente de configuración para dejar listo tu comercio. Podés cambiar de plan desde la app cuando quieras.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {planes.map((plan) => {
            const destacado = plan.codigo === "pro";
            const beneficios =
              BENEFICIOS_POR_PLAN[plan.codigo] || BENEFICIOS_POR_PLAN.basico;
            const precio = Number(plan.precio_mensual || 0);
            return (
              <div
                key={plan.codigo}
                className={`rounded-2xl border p-6 flex flex-col justify-between gap-6 ${
                  destacado
                    ? "border-accent bg-surface-elevated shadow-sm"
                    : "border-border bg-surface-elevated"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {plan.nombre}
                    </h3>
                    {destacado && (
                      <span className="rounded-full bg-trust-soft px-2.5 py-0.5 text-xs font-semibold text-trust">
                        Recomendado
                      </span>
                    )}
                  </div>

                  <div className="font-display text-3xl font-extrabold text-foreground">
                    {precio > 0 ? `$${precio.toLocaleString("es-AR")}` : "Consultar"}
                    {precio > 0 && (
                      <span className="text-sm font-normal text-muted"> / mes</span>
                    )}
                  </div>

                  <ul className="space-y-2.5 text-sm text-muted">
                    {beneficios.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-trust shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/registro?plan=${encodeURIComponent(plan.codigo)}`}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                    destacado
                      ? "bg-accent text-surface-elevated hover:bg-accent-hover"
                      : "bg-foreground text-surface-elevated hover:opacity-90"
                  }`}
                >
                  <span>Contratar {plan.nombre}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

