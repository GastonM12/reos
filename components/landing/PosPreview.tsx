"use client";

import { useState } from "react";
import { CheckCircle2, Smartphone, WifiOff, Monitor, QrCode } from "lucide-react";

interface PosPreviewProps {
  mode: "carniceria" | "almacen";
}

export function PosPreview({ mode }: PosPreviewProps) {
  const [view, setView] = useState<"pos" | "pwa">("pos");

  const items =
    mode === "carniceria"
      ? [
          {
            code: "EAN-13 · 200104",
            name: "Asado de tira novillito",
            qty: "1,450 kg",
            tag: "Balanza Kretz",
          },
          {
            code: "RECETA · ELAB",
            name: "Milanesas de nalga",
            qty: "0,800 kg",
            tag: "Descuenta stock",
          },
        ]
      : [
          {
            code: "EAN · 7791234",
            name: "Yerba mate suave 1 kg",
            qty: "2 u.",
            tag: "Catálogo maestro",
          },
          {
            code: "EAN-13 · 020045",
            name: "Queso cremoso feteado",
            qty: "0,520 kg",
            tag: "Balanza PLU",
          },
        ];

  return (
    <div className="rounded-2xl border border-border bg-surface-elevated shadow-sm overflow-hidden">
      {/* Preview switcher bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-3.5 py-2.5">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-trust-soft px-2.5 py-1 text-xs font-medium text-trust">
          <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sin internet · Guardado local</span>
        </div>

        <div
          className="inline-flex rounded-lg border border-border bg-surface-elevated p-0.5 text-xs"
          role="tablist"
          aria-label="Vista previa del sistema REOS"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "pos"}
            onClick={() => setView("pos")}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-2 font-medium transition-colors ${
              view === "pos"
                ? "bg-foreground text-surface-elevated"
                : "text-muted hover:text-foreground"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mostrador</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "pwa"}
            onClick={() => setView("pwa")}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-2 font-medium transition-colors ${
              view === "pwa"
                ? "bg-foreground text-surface-elevated"
                : "text-muted hover:text-foreground"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Celular</span>
          </button>
        </div>
      </div>

      {view === "pos" ? (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-muted font-mono">
            <span>CAJA 01 · TURNO MAÑANA</span>
            <span>ATAJOS: Alt+1 .. Alt+6</span>
          </div>

          <div className="divide-y divide-border rounded-xl border border-border bg-background">
            {items.map((item) => (
              <div
                key={item.code}
                className="flex items-center justify-between gap-3 px-3.5 py-3"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs text-muted">{item.code}</p>
                  <p className="truncate text-sm font-semibold text-foreground">
                    {item.name}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-xs font-semibold text-foreground">
                    {item.qty}
                  </p>
                  <p className="text-xs text-trust font-medium">{item.tag}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg border border-border bg-surface px-3 py-2">
              <span className="block text-xs text-muted">Pago combinado</span>
              <span className="font-semibold text-foreground">
                Efectivo + MP QR
              </span>
            </div>
            <div className="rounded-lg border border-border bg-surface px-3 py-2">
              <span className="block text-xs text-muted">Comprobante</span>
              <span className="font-semibold text-foreground">
                Factura B · Cola ARCA
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-foreground px-4 py-3 text-surface-elevated">
            <div className="flex items-center gap-2 text-xs">
              <QrCode className="h-4 w-4 text-surface-elevated/80" aria-hidden="true" />
              <span>Ticket térmico + CAE automático al volver señal</span>
            </div>
            <span className="font-mono text-xs font-semibold text-trust-soft">
              LISTO
            </span>
          </div>
        </div>
      ) : (
        <div className="p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Panel Dueño · PWA
              </p>
              <p className="text-sm font-semibold text-foreground">
                Control en tiempo real desde tu celular
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-trust-soft px-2.5 py-1 text-xs font-semibold text-trust">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Push activo
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-xs text-muted">Estado de cajas</p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                Turno abierto · Auditable
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-xs text-muted">Contingencia ARCA</p>
              <p className="mt-1 text-sm font-semibold text-trust">
                Sincronización automática
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-xs text-muted">Stock & Cámara</p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                Kardex + alerta mínimo
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-xs text-muted">Fiados (Cta. Cte.)</p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                Tope de deuda por cliente
              </p>
            </div>
          </div>

          <p className="text-xs text-muted">
            Vista ilustrativa de las pantallas reales del sistema.{" "}
            <span className="font-medium text-foreground">
              [COMPLETAR: captura real o video corto del POS]
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

