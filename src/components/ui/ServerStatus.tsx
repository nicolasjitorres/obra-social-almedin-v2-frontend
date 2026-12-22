import type { ServerState } from "../../lib/server";

const TEXTO: Record<ServerState, string> = {
  despertando: "Encendiendo el servidor de la demo. Puede tardar unos minutos.",
  listo: "La demo está lista para usar.",
  "sin-respuesta": "El servidor no respondió. Podés ver el código en GitHub o volver a probar más tarde.",
};

export default function ServerStatus({ state }: { state: ServerState }) {
  return (
    <p className={`server-status ${state}`} role="status">
      {TEXTO[state]}
    </p>
  );
}
