import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "../../store/authStore";
import api from "../../lib/axios";
import type { AuthResponse } from "../../types";
import ThemeToggle from "../../components/ui/ThemeToggle";
import Logo from "../../components/ui/Logo";
import ServerStatus from "../../components/ui/ServerStatus";
import { CUENTAS_DEMO } from "../../lib/demo";
import { useServer } from "../../lib/server";

const schema = z.object({
  email: z.string().email("Escribí un email válido"),
  password: z.string().min(1, "Escribí tu contraseña"),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const { token, user } = useAuthStore();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const server = useServer();

  useEffect(() => {
    if (token && user) {
      if (user.role === "ADMIN") navigate("/admin/dashboard");
      else if (user.role === "AFFILIATE") navigate("/affiliate/dashboard");
      else navigate("/specialist/dashboard");
    }
  }, [token, user, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");
    try {
      const res = await api.post<AuthResponse>("/auth/login", data);
      const { token, role, fullName, userId } = res.data;
      setAuth({ userId, fullName, role, token }, token);
      if (role === "ADMIN") navigate("/admin/dashboard");
      else if (role === "AFFILIATE") navigate("/affiliate/dashboard");
      else navigate("/specialist/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "No se pudo iniciar sesión. Revisá tu conexión y probá de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <header>
        <Logo size="md" onClick={() => navigate("/")} />
        <ThemeToggle />
      </header>
      <main>
        <section className="login-demo">
          <h2>Entrar con una cuenta de prueba</h2>
          <p>Los datos son ficticios y cualquiera puede cambiarlos.</p>
          {CUENTAS_DEMO.map((c) => (
            <button key={c.rol} type="button" className="btn-secondary" disabled={loading || server !== "listo"} onClick={() => onSubmit(c)}>
              Entrar como {c.rol.toLowerCase()}
            </button>
          ))}
          <ServerStatus state={server} />
        </section>

        <section>
          <h1>Iniciar sesión</h1>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <input {...register("email")} id="email" type="email" className={`form-input ${errors.email ? "err" : ""}`} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
              {errors.email && <p className="form-error" id="email-error">{errors.email.message}</p>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="password">Contraseña</label>
              <input {...register("password")} id="password" type="password" className={`form-input ${errors.password ? "err" : ""}`} autoComplete="current-password" aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} />
              {errors.password && <p className="form-error" id="password-error">{errors.password.message}</p>}
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>{loading ? "Ingresando…" : "Ingresar"}</button>
            <p className="login-error" role="alert">{error}</p>
          </form>
          <Link to="/">Volver al inicio</Link>
        </section>
      </main>
    </div>
  );
}
