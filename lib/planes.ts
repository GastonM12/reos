export interface PlanPublico {
  id: string;
  codigo: string;
  nombre: string;
  descripcion?: string | null;
  caracteristicas?: string[];
  precio_mensual: number;
  orden?: number;
}

const FALLBACK_PROD_API_URL = "https://api.reos.ar";

export function obtenerApiUrlPublica(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:4000";
  }
  return FALLBACK_PROD_API_URL;
}

export function normalizarPlanesPublicos(raw: unknown): PlanPublico[] {
  if (!Array.isArray(raw)) return [];

  const planesValidos: PlanPublico[] = [];

  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;

    const codigo =
      typeof record.codigo === "string" ? record.codigo.trim() : "";
    const nombre =
      typeof record.nombre === "string" ? record.nombre.trim() : "";
    const precio = Number(record.precio_mensual ?? 0);

    if (!codigo || !nombre || !Number.isFinite(precio) || precio <= 0) {
      continue;
    }

    const id =
      typeof record.id === "string" && record.id.trim()
        ? record.id.trim()
        : codigo;

    const descripcion =
      typeof record.descripcion === "string" && record.descripcion.trim()
        ? record.descripcion.trim()
        : null;

    const caracteristicas = Array.isArray(record.caracteristicas)
      ? record.caracteristicas
          .filter((c): c is string => typeof c === "string")
          .map((c) => c.trim())
          .filter(Boolean)
      : undefined;

    const orden =
      typeof record.orden === "number" && Number.isFinite(record.orden)
        ? record.orden
        : undefined;

    planesValidos.push({
      id,
      codigo,
      nombre,
      descripcion,
      caracteristicas,
      precio_mensual: precio,
      orden,
    });
  }

  return planesValidos.sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999));
}

export function esPlanDestacado(
  plan: PlanPublico,
  index: number,
  planes: PlanPublico[],
): boolean {
  if (planes.length <= 1) return false;
  const tienePro = planes.some((p) => p.codigo.toLowerCase() === "pro");
  if (tienePro) {
    return plan.codigo.toLowerCase() === "pro";
  }
  if (planes.length >= 4) {
    return index === 2;
  }
  return index === 1;
}

export function formatearPrecioArs(monto: number): string {
  return `$${Math.round(monto).toLocaleString("es-AR")}`;
}
