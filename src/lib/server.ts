import { useEffect, useState } from "react";

export type ServerState = "despertando" | "listo" | "sin-respuesta";

/** La demo corre en un servidor gratuito que se duerme. Se lo despierta apenas alguien abre la página. */
const HEALTH_URL = new URL("/q/health", new URL(import.meta.env.VITE_API_URL ?? "/api", window.location.origin)).href;
const REINTENTO_MS = 4000;
const LIMITE_MS = 5 * 60 * 1000;

export function useServer(): ServerState {
  const [state, setState] = useState<ServerState>("despertando");

  useEffect(() => {
    const inicio = Date.now();
    let timer: number | undefined;
    let activo = true;

    const probar = async () => {
      const ok = await fetch(HEALTH_URL).then((r) => r.ok).catch(() => false);
      if (!activo) return;
      if (ok) return setState("listo");
      if (Date.now() - inicio > LIMITE_MS) return setState("sin-respuesta");
      timer = window.setTimeout(probar, REINTENTO_MS);
    };
    probar();

    return () => {
      activo = false;
      window.clearTimeout(timer);
    };
  }, []);

  return state;
}
