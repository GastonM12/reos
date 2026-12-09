import {
  ArrowRight,
  Check,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import {
  COMPARISON_ROWS,
  FEATURE_BLOCKS,
  PAIN_SECTIONS,
  THREE_STEPS,
  type FunnelVariantConfig,
} from "@/lib/funnel-variants";
import type { PlanPublico } from "@/lib/planes";
import { LandingTracker } from "@/components/analytics/LandingTracker";
import { LogoReos } from "@/components/brand/LogoReos";
import { FaqAccordion } from "./FaqAccordion";
import { PosPreview } from "./PosPreview";
import { RubroTabs } from "./RubroTabs";
import { SeccionPlanes } from "./SeccionPlanes";

interface FunnelLandingProps {
  variant: FunnelVariantConfig;
  planesIniciales?: PlanPublico[];
}

export function FunnelLanding({
  variant,
  planesIniciales = [],
}: FunnelLandingProps) {
  const painSection = PAIN_SECTIONS[variant.id];

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-0">
      <LandingTracker variant={variant.id} />
      {/* Minimal distraction-free top bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-[#FAF9F5]">
              <LogoReos size={22} />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
              REOS
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-trust-soft px-2.5 py-0.5 text-xs font-medium text-trust">
              <WifiOff className="h-3 w-3" aria-hidden="true" />
              Sin internet · ARCA
            </span>
          </div>

          <a
            href="#planes"
            data-cta-position="header"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-surface-elevated transition-colors hover:bg-accent-hover"
          >
            <span>{variant.primaryCta}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. HERO (Above the fold mobile-first) */}
        <section
          data-track-section="hero"
          className="mx-auto max-w-5xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-16"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="space-y-5 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-2xl sm:rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-foreground">
                {variant.eyebrow}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-foreground">
                {variant.headline}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-muted">
                {variant.subheadline}
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <a
                  href="#planes"
                  data-cta-position="hero"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-surface-elevated shadow-sm transition-colors hover:bg-accent-hover"
                >
                  <span>{variant.primaryCta}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40"
                >
                  <span>{variant.secondaryCta}</span>
                </a>
              </div>

              <p className="text-xs sm:text-sm font-medium text-muted">
                {variant.trustLine}
              </p>
            </div>

            <div className="lg:col-span-6">
              <PosPreview mode={variant.previewMode} />
            </div>
          </div>
        </section>

        {/* 2. BANDA DE RUBROS (Selector interactivo) */}
        <section
          data-track-section="rubros"
          className="border-y border-border bg-surface/60 py-12 sm:py-16"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-6">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                Multi-rubro configurable
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Activá solo lo que usa tu mostrador
              </h2>
              <p className="text-sm sm:text-base text-muted">
                Si tenés un almacén, no ves pantallas de carnicería. Si tenés un
                comercio híbrido, combinás módulos en una sola caja.
              </p>
            </div>

            <RubroTabs defaultRubro={variant.defaultRubro} />
          </div>
        </section>

        {/* 3. EL PROBLEMA DEL MOSTRADOR */}
        <section
          data-track-section="pains"
          className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {painSection.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {painSection.heading}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {painSection.scenes.map((scene) => (
              <article
                key={scene.title}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5 space-y-4"
              >
                <div className="space-y-2">
                  <span className="inline-block rounded-md bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-foreground">
                    {scene.moment}
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {scene.title}
                  </h3>
                  <p className="text-sm text-muted">{scene.consequence}</p>
                </div>

                <div className="border-t border-border pt-3 text-sm text-foreground">
                  <span className="font-semibold text-trust block mb-1">
                    Con REOS:
                  </span>
                  {scene.reosFix}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. CÓMO FUNCIONA EN 3 PASOS */}
        <section
          id="como-funciona"
          data-track-section="como_funciona"
          className="scroll-mt-20 border-y border-border bg-surface/60 py-12 sm:py-16"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                Puesta en marcha simple
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Empezás en 3 pasos, sin frenar el local
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {THREE_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-surface-elevated p-5 space-y-2.5"
                >
                  <span className="font-mono text-sm font-bold text-accent">
                    PASO {item.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CAPACIDADES CLAVE + COMPARATIVA */}
        <section
          data-track-section="funciones"
          className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 space-y-12"
        >
          <div className="space-y-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Todo lo que pasa en el mostrador, conectado
              </h2>
              <p className="text-sm sm:text-base text-muted">
                Sin funciones de relleno: cada módulo resuelve una tarea real de
                caja, facturación o control.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {FEATURE_BLOCKS.map((block) => (
                <div
                  key={block.tag}
                  className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-6 space-y-3"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                    {block.tag}
                  </span>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {block.title}
                  </h3>
                  <ul className="space-y-2">
                    {block.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-muted"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-trust"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Comparativa compacta */}
          <div className="space-y-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
              Por qué REOS frente a un sistema web genérico
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-border bg-surface-elevated">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="border-b border-border bg-surface text-xs uppercase font-mono text-muted">
                  <tr>
                    <th className="px-4 py-3">Situación</th>
                    <th className="px-4 py-3">Sistema web genérico</th>
                    <th className="px-4 py-3 text-foreground">REOS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.topic}>
                      <td className="px-4 py-3 font-semibold text-foreground">
                        {row.topic}
                      </td>
                      <td className="px-4 py-3 text-muted">{row.generic}</td>
                      <td className="px-4 py-3 font-medium text-trust">
                        {row.reos}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6. PLANES Y SUSCRIPCIÓN */}
        <SeccionPlanes planesIniciales={planesIniciales} />

        {/* 7. FAQ (Manejo de objeciones) */}
        <section
          data-track-section="faq"
          className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 space-y-6"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Dudas frecuentes
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Preguntas antes de cambiar tu sistema
            </h2>
          </div>

          <FaqAccordion />
        </section>

        {/* 8. CTA FINAL (Cierre directo a planes) */}
        <section
          id="empezar"
          data-track-section="cta_final"
          className="scroll-mt-20 mx-auto max-w-5xl px-4 pb-16 sm:px-6"
        >
          <div className="rounded-2xl bg-foreground px-6 py-10 sm:px-10 sm:py-12 text-surface-elevated space-y-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-surface-elevated/10 px-3 py-1 text-xs font-medium text-surface-elevated">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>
                  Activación online · Modo pruebas ARCA incluido sin emitir
                  facturas reales
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Probá REOS en tu mostrador sin frenar tus ventas
              </h2>
              <p className="text-sm sm:text-base text-surface-elevated/80">
                Elegí tu plan, creá tu cuenta y dejá listo tu comercio paso a
                paso. Podés cargar productos y probar la facturación ARCA en
                homologación antes de emitir comprobantes en vivo.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#planes"
                data-cta-position="final"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-surface-elevated transition-colors hover:bg-accent-hover"
              >
                <span>Elegir mi plan</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <span className="text-xs text-surface-elevated/75">
                Suscripción mensual vía Mercado Pago · Cambiás o cancelás cuando
                quieras.
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Clean minimal footer */}
      <footer className="border-t border-border bg-surface/50 py-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 text-xs text-muted">
          <p className="flex items-center gap-2">
            <LogoReos size={20} className="shrink-0" />
            <span>
              REOS · Sistema de mostrador sin internet y facturación ARCA
            </span>
          </p>
          <nav
            aria-label="Enlaces legales y navegación"
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#planes"
              className="py-1 text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              Planes
            </a>
            <a
              href="/terminos"
              className="py-1 text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              Términos
            </a>
            <a
              href="/privacidad"
              className="py-1 text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              Privacidad
            </a>
            <a
              href="/arrepentimiento"
              className="py-1 text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              Botón de arrepentimiento
            </a>
          </nav>
        </div>
      </footer>

      {/* Mobile sticky bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
        <a
          href="#planes"
          data-cta-position="sticky_mobile"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-surface-elevated shadow-sm"
        >
          <span>{variant.primaryCta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
