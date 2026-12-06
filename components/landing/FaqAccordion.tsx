import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/funnel-variants";

export function FaqAccordion() {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-surface-elevated">
      {FAQ_ITEMS.map((item) => (
        <details key={item.q} className="group px-5 py-4 sm:px-6">
          <summary className="flex cursor-pointer list-none [&::-webkit-details-marker]:hidden items-center justify-between gap-4 text-left font-display text-base font-semibold text-foreground">
            <span>{item.q}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}

