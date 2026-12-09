"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RefreshCw } from "lucide-react";
import {
  esPlanDestacado,
  formatearPrecioArs,
  normalizarPlanesPublicos,
  obtenerApiUrlPublica,
  type PlanPublico,
} from "@/lib/planes";

interface SeccionPlanesProps {
  planesIniciales?: PlanPublico[];
}

const CARACTERISTICAS_FALLBACK_MINIMO = [
  "Caja en tu PC sin depender de internet + facturación ARCA",
  "Control de stock, caja y ventas desde tu celular",
];

function obtenerGridClass(cantidad: number): string {
  if (cantidad <= 1) return "grid gap-5 grid-cols-1 max-w-md mx-auto";
  if (cantidad === 2) return "grid gap-5 grid-cols-1 md:grid-cols-2";
  if (cantidad === 3) return "grid gap-5 grid-cols-1 lg:grid-cols-3";
  return "grid gap-5 grid-cols-1 md:grid-cols-2 xl:grid-cols-4";
}

export function SeccionPlanes({ planesIniciales = [] }: SeccionPlanesProps) {
  const [planes, setPlanes] = useState<PlanPublico[]>(planesIniciales);
  const [cargando, setCargando] = useState<boolean>(planesIniciales.length === 0);
  const [errorCarga, setErrorCarga] = useState<boolean>(false);

  const cargarPlanes = useCallback(async (signal?: AbortSignal) => {
    const apiUrl = obtenerApiUrlPublica();
    setCargando(true);
    setErrorCarga(false);

    try {
      const res = await fetch(`${apiUrl}/publico/planes`, {
        signal,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) {
        throw new Error("No se pudieron cargar los planes.");
      }
      const data: unknown = await res.json();
      const lista = normalizarPlanesPublicos(
        data && typeof data === "object"
          ? (data as { planes?: unknown }).planes
          : [],
      );
      if (lista.length > 0) {
        setPlanes(lista);
      } else {
        setErrorCarga(true);
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setErrorCarga(true);
    } finally {
      if (!signal?.aborted) {
        setCargando(false);
      }
    }
  }, []);

  useEffect(() => {
    if (planesIniciales.length > 0) return;
    const controller = new AbortController();
    void cargarPlanes(controller.signal);
    return () => controller.abort();
  }, [planesIniciales.length, cargarPlanes]);

  return (
    <section
      id="planes"
      data-track-section="planes"
      className="scroll-mt-20 border-y border-border bg-surface/60 py-12 sm:py-16"
    >
      <div
        className={`mx-auto px-4 sm:px-6 space-y-8 ${
          planes.length >= 4 ? "max-w-7xl" : "max-w-5xl"
        }`}
      >
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
            Planes mensuales
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Elegí tu plan y activá tu local hoy mismo
          </h2>
          <p className="text-sm sm:text-base text-muted">
            Creás tu cuenta en 2 minutos, autorizás la suscripción en Mercado
            Pago y pasás directo a configurar tu comercio paso a paso.
          </p>
        </div>

        {planes.length > 0 ? (
          <div className={obtenerGridClass(planes.length)}>
            {planes.map((plan, index) => {
              const destacado = esPlanDestacado(plan, index, planes);
              const caracteristicas =
                plan.caracteristicas && plan.caracteristicas.length > 0
                  ? plan.caracteristicas
                  : CARACTERISTICAS_FALLBACK_MINIMO;

              return (
                <div
                  key={plan.id || plan.codigo}
                  className={`rounded-2xl border p-6 flex flex-col justify-between gap-6 ${
                    destacado
                      ? "border-accent bg-surface-elevated shadow-sm ring-1 ring-accent/20"
                      : "border-border bg-surface-elevated"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {plan.nombre}
                      </h3>
                      {destacado && (
                        <span className="shrink-0 rounded-full bg-trust-soft px-2.5 py-0.5 text-xs font-semibold text-trust">
                          Más elegido
                        </span>
                      )}
                    </div>

                    {plan.descripcion && (
                      <p className="text-sm leading-relaxed text-muted">
                        {plan.descripcion}
                      </p>
                    )}

                    <div className="font-display text-3xl font-extrabold text-foreground">
                      {formatearPrecioArs(plan.precio_mensual)}
                      <span className="text-sm font-normal text-muted">
                        {" "}
                        / mes
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-sm text-muted">
                      {caracteristicas.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="h-4 w-4 text-trust shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/registro?plan=${encodeURIComponent(plan.codigo)}`}
                    data-cta-position="plan_card"
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                      destacado
                        ? "bg-accent text-surface-elevated hover:bg-accent-hover"
                        : "bg-foreground text-surface-elevated hover:opacity-90"
                    }`}
                  >
                    <span>Empezar con {plan.nombre}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        ) : cargando ? (
          <div
            className="grid gap-5 grid-cols-1 md:grid-cols-2"
            aria-label="Cargando planes disponibles"
          >
            {[0, 1].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-surface-elevated p-6 space-y-4 animate-pulse"
              >
                <div className="h-6 w-1/3 rounded-md bg-surface" />
                <div className="h-9 w-1/2 rounded-md bg-surface" />
                <div className="space-y-2 pt-2">
                  <div className="h-4 w-full rounded bg-surface" />
                  <div className="h-4 w-5/6 rounded bg-surface" />
                  <div className="h-4 w-4/6 rounded bg-surface" />
                </div>
                <div className="h-11 w-full rounded-xl bg-surface pt-2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 text-center space-y-4">
            <div className="space-y-1">
              <p className="font-display text-lg font-bold text-foreground">
                {errorCarga
                  ? "No pudimos cargar los planes en este momento"
                  : "Todavía no hay planes publicados"}
              </p>
              <p className="text-sm text-muted">
                Verificá tu conexión y volvé a intentarlo para ver los precios
                actualizados.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void cargarPlanes()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-5 py-3 text-sm font-semibold text-surface-elevated transition-opacity hover:opacity-90 cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Reintentar</span>
            </button>
          </div>
        )}

        <p className="text-xs sm:text-sm text-muted text-center">
          Pagás con Mercado Pago · Cambiás de plan o cancelás desde la app
          cuando quieras · Modo pruebas ARCA incluido antes de facturar en vivo.
        </p>
      </div>
    </section>
  );
}
