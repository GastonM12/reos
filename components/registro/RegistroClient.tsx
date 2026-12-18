"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { LogoReos } from "@/components/brand/LogoReos";
import {
  esPlanDestacado,
  formatearPrecioArs,
  normalizarPlanesPublicos,
  obtenerApiUrlPublica,
  type PlanPublico,
} from "@/lib/planes";

interface RegistroClientProps {
  planesIniciales?: PlanPublico[];
}

type CampoRegistro =
  | "plan"
  | "nombreLocal"
  | "cuit"
  | "telefono"
  | "email"
  | "password"
  | "confirmarPassword";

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

function formatearCuitInput(raw: string): string {
  const digitos = raw.replace(/\D/g, "").slice(0, 11);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 10) {
    return `${digitos.slice(0, 2)}-${digitos.slice(2)}`;
  }
  return `${digitos.slice(0, 2)}-${digitos.slice(2, 10)}-${digitos.slice(10)}`;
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

function resolverPlanInicial(
  planes: PlanPublico[],
  planParam: string | null,
): string {
  if (planes.length === 0) return planParam || "";
  if (planParam && planes.some((p) => p.codigo === planParam)) {
    return planParam;
  }
  const pro = planes.find((p) => p.codigo.toLowerCase() === "pro");
  return pro ? pro.codigo : planes[0].codigo;
}

export function RegistroClient({ planesIniciales = [] }: RegistroClientProps) {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");

  const [planes, setPlanes] = useState<PlanPublico[]>(planesIniciales);
  const [cargandoPlanes, setCargandoPlanes] = useState<boolean>(
    planesIniciales.length === 0,
  );
  const [errorPlanes, setErrorPlanes] = useState<string | null>(null);

  const [planCodigo, setPlanCodigo] = useState<string>(() =>
    resolverPlanInicial(planesIniciales, planParam),
  );
  const [nombreLocal, setNombreLocal] = useState("");
  const [cuit, setCuit] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const [enviando, setEnviando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [erroresCampos, setErroresCampos] = useState<
    Partial<Record<CampoRegistro, string>>
  >({});

  const planGroupRef = useRef<HTMLDivElement>(null);
  const nombreLocalRef = useRef<HTMLInputElement>(null);
  const cuitRef = useRef<HTMLInputElement>(null);
  const telefonoRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmarPasswordRef = useRef<HTMLInputElement>(null);

  const apiBase = obtenerApiUrlPublica();

  const cargarPlanes = useCallback(
    async (signal?: AbortSignal) => {
      setCargandoPlanes(true);
      setErrorPlanes(null);

      try {
        const res = await fetch(`${apiBase}/publico/planes`, {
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
          setPlanCodigo((actual) => {
            if (actual && lista.some((p) => p.codigo === actual)) return actual;
            return resolverPlanInicial(lista, planParam);
          });
        } else {
          setErrorPlanes(
            "No pudimos cargar los planes disponibles. Intentá nuevamente en unos segundos.",
          );
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setErrorPlanes(
          "No pudimos consultar los planes actualizados. Verificá tu conexión y reintentá.",
        );
      } finally {
        if (!signal?.aborted) {
          setCargandoPlanes(false);
        }
      }
    },
    [apiBase, planParam],
  );

  useEffect(() => {
    if (planesIniciales.length > 0) return;
    const controller = new AbortController();
    void cargarPlanes(controller.signal);
    return () => controller.abort();
  }, [planesIniciales.length, cargarPlanes]);

  useEffect(() => {
    if (planParam && planes.some((p) => p.codigo === planParam)) {
      setPlanCodigo(planParam);
    }
  }, [planParam, planes]);

  const limpiarErrorCampo = (campo: CampoRegistro) => {
    setErroresCampos((prev) => {
      if (!prev[campo]) return prev;
      const next = { ...prev };
      delete next[campo];
      return next;
    });
  };

  const enfocarPrimerError = (
    errores: Partial<Record<CampoRegistro, string>>,
  ) => {
    const orden: Array<{
      campo: CampoRegistro;
      el: HTMLElement | null;
    }> = [
      { campo: "plan", el: planGroupRef.current },
      { campo: "nombreLocal", el: nombreLocalRef.current },
      { campo: "cuit", el: cuitRef.current },
      { campo: "telefono", el: telefonoRef.current },
      { campo: "email", el: emailRef.current },
      { campo: "password", el: passwordRef.current },
      { campo: "confirmarPassword", el: confirmarPasswordRef.current },
    ];

    for (const item of orden) {
      if (errores[item.campo] && item.el) {
        item.el.scrollIntoView({ behavior: "smooth", block: "center" });
        item.el.focus();
        break;
      }
    }
  };

  const planSeleccionado = planes.find((p) => p.codigo === planCodigo) ?? null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorGeneral(null);

    const nuevosErrores: Partial<Record<CampoRegistro, string>> = {};
    const nombreLimpio = nombreLocal.trim();
    const cuitLimpio = cuit.replace(/\D/g, "");
    const telefonoLimpio = telefono.trim();
    const emailLimpio = email.trim();

    if (!planSeleccionado) {
      nuevosErrores.plan = "Elegí un plan para continuar.";
    }
    if (nombreLimpio.length < 2) {
      nuevosErrores.nombreLocal =
        "Ingresá el nombre de tu local (mínimo 2 caracteres).";
    }
    if (!esCuitValido(cuitLimpio)) {
      nuevosErrores.cuit = "Revisá los 11 dígitos del CUIT.";
    }
    if (telefonoLimpio.length < 6) {
      nuevosErrores.telefono = "Ingresá un número de WhatsApp válido.";
    }
    if (!emailLimpio || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpio)) {
      nuevosErrores.email = "Ingresá un correo electrónico válido.";
    }
    if (password.length < 6) {
      nuevosErrores.password =
        "La contraseña debe tener al menos 6 caracteres.";
    }
    if (!confirmarPassword) {
      nuevosErrores.confirmarPassword =
        "Confirmá tu contraseña para continuar.";
    } else if (password !== confirmarPassword) {
      nuevosErrores.confirmarPassword =
        "Las contraseñas no coinciden. Verificá ambas antes de continuar.";
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErroresCampos(nuevosErrores);
      enfocarPrimerError(nuevosErrores);
      return;
    }

    setErroresCampos({});
    setEnviando(true);

    try {
      const res = await fetch(`${apiBase}/publico/registro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_codigo: planCodigo,
          nombre_local: nombreLimpio,
          cuit: cuitLimpio,
          email: emailLimpio,
          password,
          telefono: telefonoLimpio,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const codigoError = data?.codigo;
        const mensaje = data?.error || "No pudimos iniciar tu suscripción.";

        if (codigoError === "cuit_duplicado") {
          const errCampo = { cuit: mensaje };
          setErroresCampos(errCampo);
          enfocarPrimerError(errCampo);
          setEnviando(false);
          return;
        }
        if (codigoError === "email_duplicado") {
          const errCampo = { email: mensaje };
          setErroresCampos(errCampo);
          enfocarPrimerError(errCampo);
          setEnviando(false);
          return;
        }

        throw new Error(mensaje);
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
        (err instanceof Error &&
          /failed to fetch|networkerror/i.test(err.message));

      setErrorGeneral(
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
    <div className="min-h-screen bg-background text-foreground py-8 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-lg space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/#planes"
            className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-muted hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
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
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Suscripción segura con Mercado Pago</span>
            </div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight">
              Activá tu cuenta de REOS
            </h1>
            <p className="text-sm text-muted">
              Elegí tu plan y completá los datos de tu local para autorizar la
              suscripción mensual. Después configurás tu rubro y catálogo paso a
              paso.
            </p>
          </div>

          {errorGeneral && (
            <div
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {errorGeneral}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Selector interactivo de planes con radio cards */}
            <div
              ref={planGroupRef}
              tabIndex={-1}
              className="space-y-2 focus:outline-none"
            >
              <span className="block text-xs font-semibold text-foreground">
                Elegí tu plan *
              </span>

              {cargandoPlanes ? (
                <div
                  className="grid gap-2.5"
                  aria-label="Cargando planes disponibles"
                >
                  {[0, 1].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-border bg-background p-4 space-y-2 animate-pulse"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="h-4 w-28 rounded bg-surface" />
                        <div className="h-4 w-24 rounded bg-surface" />
                      </div>
                      <div className="h-3 w-3/4 rounded bg-surface" />
                    </div>
                  ))}
                </div>
              ) : planes.length > 0 ? (
                <div
                  role="radiogroup"
                  aria-label="Planes disponibles"
                  className="grid gap-2.5"
                >
                  {planes.map((plan, index) => {
                    const seleccionado = plan.codigo === planCodigo;
                    const destacado = esPlanDestacado(plan, index, planes);

                    return (
                      <label
                        key={plan.id || plan.codigo}
                        className={`relative flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2 ${
                          seleccionado
                            ? "border-accent bg-surface ring-1 ring-accent/30"
                            : "border-border bg-background hover:border-foreground/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name="plan_codigo"
                          value={plan.codigo}
                          checked={seleccionado}
                          onChange={() => {
                            setPlanCodigo(plan.codigo);
                            limpiarErrorCampo("plan");
                          }}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            seleccionado
                              ? "border-accent bg-accent text-surface-elevated"
                              : "border-border bg-surface-elevated"
                          }`}
                        >
                          {seleccionado && <Check className="h-3 w-3" />}
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-display text-sm font-bold text-foreground">
                                {plan.nombre}
                              </span>
                              {destacado && (
                                <span className="rounded-full bg-trust-soft px-2 py-0.5 text-[11px] font-semibold text-trust">
                                  Más elegido
                                </span>
                              )}
                            </div>
                            <span className="font-display text-sm font-extrabold text-foreground">
                              {formatearPrecioArs(plan.precio_mensual)}
                              <span className="text-xs font-normal text-muted">
                                {" "}
                                / mes
                              </span>
                            </span>
                          </div>
                          {plan.descripcion && (
                            <p className="text-xs leading-relaxed text-muted">
                              {plan.descripcion}
                            </p>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 space-y-3">
                  <p className="text-xs text-amber-900">
                    {errorPlanes ||
                      "No pudimos cargar los planes disponibles en este momento."}
                  </p>
                  <button
                    type="button"
                    onClick={() => void cargarPlanes()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-xs font-semibold text-surface-elevated hover:opacity-90 cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reintentar</span>
                  </button>
                </div>
              )}

              {erroresCampos.plan && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {erroresCampos.plan}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="registro-local"
                className="block text-xs font-semibold"
              >
                Nombre del local *
              </label>
              <input
                ref={nombreLocalRef}
                id="registro-local"
                required
                minLength={2}
                autoComplete="organization"
                value={nombreLocal}
                onChange={(e) => {
                  setNombreLocal(e.target.value);
                  limpiarErrorCampo("nombreLocal");
                }}
                aria-invalid={Boolean(erroresCampos.nombreLocal)}
                aria-describedby={
                  erroresCampos.nombreLocal ? "error-registro-local" : undefined
                }
                placeholder="Ej: Carnicería Don Pepe"
                className={`w-full rounded-xl border bg-background px-3.5 py-2.5 text-base sm:text-sm ${
                  erroresCampos.nombreLocal
                    ? "border-red-400"
                    : "border-border"
                }`}
              />
              {erroresCampos.nombreLocal && (
                <p
                  id="error-registro-local"
                  role="alert"
                  className="text-xs font-medium text-red-700"
                >
                  {erroresCampos.nombreLocal}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="registro-cuit"
                className="block text-xs font-semibold"
              >
                CUIT del comercio *
              </label>
              <input
                ref={cuitRef}
                id="registro-cuit"
                required
                inputMode="numeric"
                maxLength={13}
                value={cuit}
                onChange={(e) => {
                  setCuit(formatearCuitInput(e.target.value));
                  limpiarErrorCampo("cuit");
                }}
                aria-invalid={Boolean(erroresCampos.cuit)}
                aria-describedby="ayuda-registro-cuit"
                placeholder="Ej: 20-12345678-9"
                className={`w-full rounded-xl border bg-background px-3.5 py-2.5 text-base sm:text-sm font-mono ${
                  erroresCampos.cuit ? "border-red-400" : "border-border"
                }`}
              />
              {erroresCampos.cuit ? (
                <p
                  id="ayuda-registro-cuit"
                  role="alert"
                  className="text-xs font-medium text-red-700"
                >
                  {erroresCampos.cuit}
                </p>
              ) : (
                <p id="ayuda-registro-cuit" className="text-xs text-muted">
                  Usamos tu CUIT para identificar tu comercio en la facturación
                  ARCA.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="registro-telefono"
                className="block text-xs font-semibold"
              >
                WhatsApp de contacto *
              </label>
              <input
                ref={telefonoRef}
                id="registro-telefono"
                required
                type="tel"
                autoComplete="tel"
                value={telefono}
                onChange={(e) => {
                  setTelefono(e.target.value);
                  limpiarErrorCampo("telefono");
                }}
                aria-invalid={Boolean(erroresCampos.telefono)}
                aria-describedby={
                  erroresCampos.telefono ? "error-registro-telefono" : undefined
                }
                placeholder="Ej: 1155551234"
                className={`w-full rounded-xl border bg-background px-3.5 py-2.5 text-base sm:text-sm ${
                  erroresCampos.telefono ? "border-red-400" : "border-border"
                }`}
              />
              {erroresCampos.telefono && (
                <p
                  id="error-registro-telefono"
                  role="alert"
                  className="text-xs font-medium text-red-700"
                >
                  {erroresCampos.telefono}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="registro-email"
                className="block text-xs font-semibold"
              >
                Email de acceso *
              </label>
              <input
                ref={emailRef}
                id="registro-email"
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  limpiarErrorCampo("email");
                }}
                aria-invalid={Boolean(erroresCampos.email)}
                aria-describedby={
                  erroresCampos.email ? "error-registro-email" : undefined
                }
                placeholder="dueno@tulocal.com"
                className={`w-full rounded-xl border bg-background px-3.5 py-2.5 text-base sm:text-sm ${
                  erroresCampos.email ? "border-red-400" : "border-border"
                }`}
              />
              {erroresCampos.email && (
                <p
                  id="error-registro-email"
                  role="alert"
                  className="text-xs font-medium text-red-700"
                >
                  {erroresCampos.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="registro-password"
                className="block text-xs font-semibold"
              >
                Contraseña (mínimo 6 caracteres) *
              </label>
              <div className="relative">
                <input
                  ref={passwordRef}
                  id="registro-password"
                  required
                  type={mostrarPassword ? "text" : "password"}
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    limpiarErrorCampo("password");
                    limpiarErrorCampo("confirmarPassword");
                  }}
                  aria-invalid={Boolean(erroresCampos.password)}
                  aria-describedby={
                    erroresCampos.password
                      ? "error-registro-password"
                      : undefined
                  }
                  className={`w-full rounded-xl border bg-background px-3.5 py-2.5 pr-12 text-base sm:text-sm ${
                    erroresCampos.password ? "border-red-400" : "border-border"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setMostrarPassword((v) => !v)}
                  aria-label={
                    mostrarPassword
                      ? "Ocultar contraseña"
                      : "Ver contraseña"
                  }
                  className="absolute right-1 top-1/2 -translate-y-1/2 flex min-h-[44px] min-w-[44px] items-center justify-center text-muted hover:text-foreground cursor-pointer"
                >
                  {mostrarPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {erroresCampos.password && (
                <p
                  id="error-registro-password"
                  role="alert"
                  className="text-xs font-medium text-red-700"
                >
                  {erroresCampos.password}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="registro-confirmar-password"
                className="block text-xs font-semibold"
              >
                Confirmar contraseña *
              </label>
              <input
                ref={confirmarPasswordRef}
                id="registro-confirmar-password"
                required
                type={mostrarPassword ? "text" : "password"}
                minLength={6}
                autoComplete="new-password"
                value={confirmarPassword}
                onChange={(e) => {
                  setConfirmarPassword(e.target.value);
                  limpiarErrorCampo("confirmarPassword");
                }}
                aria-invalid={Boolean(erroresCampos.confirmarPassword)}
                aria-describedby={
                  erroresCampos.confirmarPassword
                    ? "error-registro-confirmar-password"
                    : undefined
                }
                className={`w-full rounded-xl border bg-background px-3.5 py-2.5 text-base sm:text-sm ${
                  erroresCampos.confirmarPassword
                    ? "border-red-400"
                    : "border-border"
                }`}
              />
              {erroresCampos.confirmarPassword && (
                <p
                  id="error-registro-confirmar-password"
                  role="alert"
                  className="text-xs font-medium text-red-700"
                >
                  {erroresCampos.confirmarPassword}
                </p>
              )}
            </div>

            {/* Resumen de tu suscripción */}
            {planSeleccionado && (
              <div className="rounded-xl border border-border bg-surface p-4 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted font-semibold">
                  Resumen de tu suscripción
                </p>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-sm font-bold text-foreground">
                    {planSeleccionado.nombre}
                  </span>
                  <span className="font-display text-lg font-extrabold text-foreground">
                    {formatearPrecioArs(planSeleccionado.precio_mensual)}
                    <span className="text-xs font-normal text-muted">
                      {" "}
                      / mes
                    </span>
                  </span>
                </div>
                <p className="text-xs text-muted">
                  Suscripción vía Mercado Pago · Cambiás o cancelás desde la app
                  cuando quieras.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={enviando || cargandoPlanes || !planSeleccionado}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-surface-elevated hover:bg-accent-hover disabled:opacity-50 cursor-pointer transition-colors"
            >
              {enviando && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              <span>Continuar a Mercado Pago</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
