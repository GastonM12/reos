"use client";

import { useEffect } from "react";
import { initPostHog, trackEvent } from "@/lib/analytics";
import type { VariantId } from "@/lib/funnel-variants";

interface LandingTrackerProps {
  variant: VariantId;
}

export function LandingTracker({ variant }: LandingTrackerProps) {
  useEffect(() => {
    initPostHog();
    trackEvent("landing_viewed", { variant });

    const seenSections = new Set<string>();
    const sectionNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-track-section]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = (entry.target as HTMLElement).dataset.trackSection;
          if (!section || seenSections.has(section)) continue;
          seenSections.add(section);
          trackEvent("section_viewed", { section, variant });
        }
      },
      { threshold: 0.35 },
    );

    for (const node of sectionNodes) {
      observer.observe(node);
    }

    const handleClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cta-position]",
      );
      if (!target) return;

      const ctaPosition = target.dataset.ctaPosition;
      if (!ctaPosition) return;

      trackEvent("cta_clicked", {
        cta_position: ctaPosition,
        cta_text: target.textContent?.trim() ?? "",
        variant,
      });
    };

    document.addEventListener("click", handleClick);

    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleClick);
    };
  }, [variant]);

  return null;
}

