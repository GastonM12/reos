import { cacheLife } from "next/cache";
import { normalizarPlanesPublicos, type PlanPublico } from "./planes";

function obtenerApiUrlServidor(): string {
  const configured = (
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.API_URL ||
    ""
  ).trim();
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:4000";
  }
  return "https://api.reos.ar";
}

export async function obtenerPlanesPublicosServer(): Promise<PlanPublico[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });

  const apiUrl = obtenerApiUrlServidor();

  try {
    const res = await fetch(`${apiUrl}/publico/planes`, {
      signal: AbortSignal.timeout(5000),
      headers: { Accept: "application/json" },
    });

    if (!res.ok) return [];

    const data: unknown = await res.json();
    if (!data || typeof data !== "object") return [];

    return normalizarPlanesPublicos((data as { planes?: unknown }).planes);
  } catch {
    return [];
  }
}
