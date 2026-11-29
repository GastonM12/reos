"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { RUBROS, type RubroId } from "@/lib/funnel-variants";

interface RubroTabsProps {
  defaultRubro: RubroId;
}

export function RubroTabs({ defaultRubro }: RubroTabsProps) {
  const [activeId, setActiveId] = useState<RubroId>(defaultRubro);
  const activeRubro = RUBROS.find((r) => r.id === activeId) ?? RUBROS[0];

  return (
    <div className="space-y-4">
      {/* Horizontal scrollable pills on mobile */}
      <div
        className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        role="tablist"
        aria-label="Rubros compatibles con REOS"
      >
        {RUBROS.map((rubro) => {
          const isActive = rubro.id === activeId;
          return (
            <button
              key={rubro.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(rubro.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-foreground bg-foreground text-surface-elevated"
                  : "border-border bg-surface-elevated text-foreground hover:border-foreground/40"
              }`}
            >
              <span>{rubro.name}</span>
              {rubro.badge ? (
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isActive
                      ? "bg-accent text-surface-elevated"
                      : "bg-surface text-muted"
                  }`}
                >
                  {rubro.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Active rubro detail card */}
      <div
        role="tabpanel"
        className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1.5">
          <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
            {activeRubro.name}
          </h3>
          <p className="text-sm sm:text-base text-muted">{activeRubro.summary}</p>
        </div>

        <ul className="grid gap-2.5 sm:grid-cols-2">
          {activeRubro.modules.map((mod) => (
            <li key={mod} className="flex items-start gap-2.5 text-sm text-foreground">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-trust-soft text-trust">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{mod}</span>
            </li>
          ))}
        </ul>

        <div className="rounded-xl border border-border bg-surface px-4 py-3 text-xs sm:text-sm text-foreground">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted block mb-1">
            Flujo en mostrador
          </span>
          {activeRubro.exampleFlow}
        </div>
      </div>
    </div>
  );
}

