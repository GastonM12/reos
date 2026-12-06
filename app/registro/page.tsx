"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { LogoReos } from "@/components/brand/LogoReos";

interface PlanPublico {
  codigo: string;
  nombre: string;
  precio_mensual: number;
}

function esCuitValido(valor: string): boolean {
  const limpio = valor.replace(/\D/g, "");
  if (!/^\d{11}$/.test(limpio)) return false;
  const pesos = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  let suma = 0;
  for (let i = 0; i < 10; i++) {
    suma += Number(limpio[i]) * pesos[i];
  }
  const resto = suma % 11;
  const verificador = resto === 0 ? 0 : resto === 1 ? 9 : 11 - resto;
  return verificador === Number(limpio[10]);
}

function esUrlCheckoutValida(rawUrl: unknown): rawUrl is string {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:") return true;
    return (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}

function FormularioRegistro() {
  const searchParams = useSearchParams();
  const planInicial = searchParams.get("plan") || "pro";

  const [planes, setPlanes] = useState<PlanPublico[]>([
    { codigo: "basico", nombre: "Plan Básico", precio_mensual: 0 },
    { codigo: "pro", nombre: "Plan Pro", precio_mensual: 0 },
  ]);
  const [cargandoPlanes, setCargandoPlanes] = useState(true);
  const [errorPlanes, setErrorPlanes] = useState<string | null>(null);

  const [planCodigo, setPlanCodigo] = useState(planInicial);
  const [nombreLocal, setNombreLocal] = useState("");
  const [cuit, setCuit] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [telefono, setTelefono] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiBase = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
  ).replace(/\/$/, "");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiBase}/publico/planes`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("No se pudieron cargar los planes.");
        return res.json();
      })
      .then((data) => {
        setErrorPlanes(null);
        if (Array.isArray(data?.planes) && data.planes.length > 0) {
          setPlanes(data.planes);
          if (!data.planes.some((p: PlanPublico) => p.codigo === planInicial)) {
            setPlanCodigo(data.planes[0].codigo);
          }
        }
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setErrorPlanes(
          "No pudimos consultar los planes actualizados. Verificá tu conexión antes de continuar.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargandoPlanes(false);
        }
      });

    return () => controller.abort();
  }, [apiBase, planInicial]);

  const planSeleccionado = planes.find((p) => p.codigo === planCodigo);
  const precioSinConfigurar =
    !cargandoPlanes && (!planSeleccionado || Number(planSeleccionado.precio_mensual) <= 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cuitLimpio = cuit.replace(/\D/g, "");
    if (!esCuitValido(cuitLimpio)) {
      setError("El CUIT debe tener 11 dígitos y un dígito verificador válido.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (password !== confirmarPassword) {
      setError("Las contraseñas no coinciden. Verificá ambas antes de continuar.");
      return;
    }

    setEnviando(true);

    try {
      const res = await fetch(`${apiBase}/publico/registro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_codigo: planCodigo,
          nombre_local: nombreLocal.trim(),
          cuit: cuitLimpio,
          email: email.trim(),
          password,
          telefono: telefono.trim(),
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || "No pudimos iniciar tu suscripción.");
      }

      if (!esUrlCheckoutValida(data?.init_point)) {
        throw new Error(
          "La API devolvió un enlace de pago inválido para Mercado Pago.",
        );
      }

      window.location.href = data.init_point;
    } catch (err: unknown) {
      const esErrorRed =
        err instanceof TypeError ||
        (err instanceof Error && /failed to fetch|networkerror/i.test(err.message));

      setError(
        esErrorRed
          ? "No pudimos conectar con el servidor. Intentá nuevamente en unos segundos."
          : err instanceof Error
            ? err.message
            : "Ocurrió un error al registrar el local.",
      );
      setEnviando(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-lg space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-muted hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a REOS</span>
          </Link>
          <div className="flex items-center gap-2">
            <LogoReos size={22} />
            <span className="font-display text-sm font-extrabold tracking-tight text-foreground">
              REOS
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-trust-soft px-3 py-1 text-xs font-semibold text-trust">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Suscripción segura con Mercado Pago</span>
            </div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight">
              Activá tu cuenta de REOS
            </h1>
            <p className="text-sm text-muted">
              Completá los datos de tu local para autorizar la suscripción mensual. Luego configuramos tu rubro y catálogo paso a paso.
            </p>
          </div>

          {errorPlanes && (
            <div
              role="status"
              className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-800"
            >
              {errorPlanes}
            </div>
          )}

          {!errorPlanes && precioSinConfigurar && (
            <div
              role="status"
              className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-800"
            >
              El precio del plan aún no está configurado en el servidor; si falla el checkout, contactanos para activarlo.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="registro-plan" className="block text-xs font-semibold">
                Plan elegido
              </label>
              <select
                id="registro-plan"
                value={planCodigo}
                disabled={cargandoPlanes}
                onChange={(e) => setPlanCodigo(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm disabled:opacity-60"
              >
                {planes.map((p) => (
                  <option key={p.codigo} value={p.codigo}>
                    {p.nombre}
                    {Number(p.precio_mensual) > 0
                      ? ` — $${Number(p.precio_mensual).toLocaleString("es-AR")}/mes`
                      : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="registro-local" className="block text-xs font-semibold">
                Nombre del local *
              </label>
              <input
                id="registro-local"
                required
                minLength={2}
                autoComplete="organization"
                value={nombreLocal}
                onChange={(e) => setNombreLocal(e.target.value)}
                placeholder="Ej: Carnicería Don Pepe"
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="registro-cuit" className="block text-xs font-semibold">
                CUIT (11 dígitos) *
              </label>
              <input
                id="registro-cuit"
                required
                inputMode="numeric"
                maxLength={13}
                value={cuit}
                onChange={(e) => setCuit(e.target.value)}
                placeholder="Ej: 20123456789"
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="registro-telefono" className="block text-xs font-semibold">
                WhatsApp de contacto *
              </label>
              <input
                id="registro-telefono"
                required
                type="tel"
                autoComplete="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Ej: 1155551234"
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="registro-email" className="block text-xs font-semibold">
                Email de acceso *
              </label>
              <input
                id="registro-email"
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dueno@tulocal.com"
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="registro-password" className="block text-xs font-semibold">
                Contraseña (mínimo 6 caracteres) *
              </label>
              <div className="relative">
                <input
                  id="registro-password"
                  required
                  type={mostrarPassword ? "text" : "password"}
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 pr-12 text-base sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setMostrarPassword((v) => !v)}
                  aria-label={mostrarPassword ? "Ocultar contraseña" : "Ver contraseña"}
                  className="absolute right-1 top-1/2 -translate-y-1/2 flex min-h-[44px] min-w-[44px] items-center justify-center text-muted hover:text-foreground cursor-pointer"
                >
                  {mostrarPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="registro-confirmar" className="block text-xs font-semibold">
                Repetir contraseña *
              </label>
              <input
                id="registro-confirmar"
                required
                type={mostrarPassword ? "text" : "password"}
                minLength={6}
                autoComplete="new-password"
                value={confirmarPassword}
                onChange={(e) => setConfirmarPassword(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-base sm:text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={enviando || cargandoPlanes}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-surface-elevated hover:bg-accent-hover disabled:opacity-50 cursor-pointer"
            >
              {enviando && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Continuar a Mercado Pago</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function RegistroPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background text-sm text-muted">
          Cargando formulario...
        </div>
      }
    >
      <FormularioRegistro />
    </Suspense>
  );
}
