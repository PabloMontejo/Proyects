// Fase 0: pantalla simple que llama a /api/ping del backend y muestra el estado.
// Asi comprobamos que el frontend (Vercel) habla con el backend (Render).
import { useEffect, useState } from "react";

// La direccion del backend viene de la variable de entorno VITE_API_URL.
// Si no esta definida, usamos localhost para desarrollo en local.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  // Estado de la conexion: "cargando", "ok" o "error".
  const [estado, setEstado] = useState<"cargando" | "ok" | "error">("cargando");
  const [mensaje, setMensaje] = useState<string>("");

  useEffect(() => {
    // Al abrir la pagina, preguntamos al backend si esta vivo.
    fetch(`${API_URL}/api/ping`)
      .then((res) => res.json())
      .then((data) => {
        setEstado("ok");
        setMensaje(data.message ?? "OK");
      })
      .catch(() => {
        setEstado("error");
        setMensaje("No se pudo conectar con el backend.");
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow p-6 text-center">
        <h1 className="text-xl font-bold text-slate-800">Diseño Solar</h1>
        <p className="text-sm text-slate-500 mt-1">Fase 0 — conexión</p>

        <div className="mt-6">
          {estado === "cargando" && (
            <span className="text-slate-500">Conectando…</span>
          )}
          {estado === "ok" && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl">✅</span>
              <span className="text-lg font-semibold text-green-600">OK</span>
              <span className="text-sm text-slate-500">{mensaje}</span>
            </div>
          )}
          {estado === "error" && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl">⚠️</span>
              <span className="text-lg font-semibold text-red-600">Error</span>
              <span className="text-sm text-slate-500">{mensaje}</span>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-400 mt-6 break-all">API: {API_URL}</p>
      </div>
    </div>
  );
}
