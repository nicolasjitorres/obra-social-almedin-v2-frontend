/** Cuentas públicas de la demo: las crea db/demo/R__demo.sql en el backend. */
export const CUENTAS_DEMO = [
  { rol: "Afiliado", email: "johndoe@mail.com", password: "password1234" },
  { rol: "Especialista", email: "ana@email.com", password: "password1234" },
  { rol: "Administrador", email: "admin@almedin.com", password: "Admin1234!" },
] as const;

export const REPO = "https://github.com/nicolasjitorres/obra-social-almedin-v2";
