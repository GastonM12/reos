import { Suspense } from "react";
import { RegistroClient } from "@/components/registro/RegistroClient";
import { obtenerPlanesPublicosServer } from "@/lib/planes-server";

export default async function RegistroPage() {
  const planesIniciales = await obtenerPlanesPublicosServer();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background text-sm text-muted">
          Cargando formulario...
        </div>
      }
    >
      <RegistroClient planesIniciales={planesIniciales} />
    </Suspense>
  );
}
