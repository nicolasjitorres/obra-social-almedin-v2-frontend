import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../../components/ui/Logo";
import ServerStatus from "../../components/ui/ServerStatus";
import ThemeToggle from "../../components/ui/ThemeToggle";
import { REPO } from "../../lib/demo";
import { useServer } from "../../lib/server";
import { useAuthStore } from "../../store/authStore";

const PANEL = { ADMIN: "/admin/dashboard", AFFILIATE: "/affiliate/dashboard", SPECIALIST: "/specialist/dashboard" };

const HORARIOS = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30"];
const OCUPADOS = ["09:30", "11:00", "11:30"];

const PORTALES = [
  { titulo: "Afiliado", texto: "Busca un especialista, elige un horario libre y ve su historial. Puede cancelar sin penalidad hasta dos horas antes." },
  { titulo: "Especialista", texto: "Ve su agenda del día, carga notas y recetas, deriva pacientes y marca los días que no atiende. Los turnos nuevos aparecen sin recargar." },
  { titulo: "Administrador", texto: "Da de alta afiliados y especialistas, organiza los horarios y revisa las penalidades." },
];

const REGLAS = [
  { titulo: "Un horario, una persona", texto: "Si dos afiliados piden el mismo turno a la vez, la base de datos acepta uno y al otro le avisa que ya está ocupado." },
  { titulo: "Tres faltas suspenden", texto: "Cada ausencia o cancelación tardía suma una penalidad. Con la tercera, el afiliado no puede sacar turnos por 30 días." },
  { titulo: "Los cambios de horario avisan", texto: "Si un especialista achica su horario, los turnos que quedan afuera se cancelan y se registra el motivo." },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { user, token } = useAuthStore();
  const server = useServer();
  const [horario, setHorario] = useState("10:00");
  const destino = token && user ? PANEL[user.role as keyof typeof PANEL] : "/login";
  const ingresar = token ? "Ir a mi panel" : "Probar la demo";

  return (
    <div className="landing">
      <header className="landing-top">
        <Logo size="md" onClick={() => navigate("/")} />
        <nav aria-label="Principal">
          <a href="#portales">Portales</a>
          <a href="#reglas">Reglas</a>
          <a href={`${REPO}-backend`}>Código</a>
          <ThemeToggle />
        </nav>
      </header>

      <main>
        <section className="landing-hero">
          <div>
            <h1>Turnos médicos para una obra social</h1>
            <p>
              Almedin es un proyecto de demostración: la obra social, los médicos y los pacientes son
              ficticios. El sistema funciona de verdad.
            </p>
            <Link className="landing-cta" to={destino}>{ingresar}</Link>
            <ServerStatus state={server} />
          </div>

          <div className="turnero">
            <h2>Cardiología, Dra. Ana Gómez</h2>
            <p>Lunes, turnos de 30 minutos</p>
            <div className="turnero-horas" role="group" aria-label="Horarios de ejemplo">
              {HORARIOS.map((h) => (
                <button key={h} type="button" disabled={OCUPADOS.includes(h)} aria-pressed={h === horario} onClick={() => setHorario(h)}>
                  {h}
                </button>
              ))}
            </div>
            <p aria-live="polite">Elegiste las <strong>{horario}</strong>. Es un ejemplo: acá no se reserva nada.</p>
          </div>
        </section>

        <section id="portales" className="landing-bloque">
          <h2>Qué puede hacer cada persona</h2>
          <dl>{PORTALES.map((p) => <div key={p.titulo}><dt>{p.titulo}</dt><dd>{p.texto}</dd></div>)}</dl>
        </section>

        <section id="reglas" className="landing-bloque">
          <h2>Reglas que aplica el sistema</h2>
          <dl>{REGLAS.map((r) => <div key={r.titulo}><dt>{r.titulo}</dt><dd>{r.texto}</dd></div>)}</dl>
        </section>
      </main>

      <footer className="landing-pie">
        <p>
          Proyecto de <a href="https://nicolastorres.dev">Nicolás Torres</a>. Código del{" "}
          <a href={`${REPO}-backend`}>backend</a> y del <a href={`${REPO}-frontend`}>frontend</a>.
        </p>
      </footer>
    </div>
  );
}
