// Fase 1: formulario de diseño + seleccion de paneles + boton Simular.
// El frontend SOLO dibuja y llama a la API; toda la fisica vive en el backend (pvlib).
import { useEffect, useState } from "react";
import Resultados from "./components/Resultados";
import type { PanelOpcion, RespuestaSimulacion } from "./types";

// La direccion del backend viene de la variable de entorno VITE_API_URL.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  // --- Parametros del sistema (lo que el usuario puede ajustar) ---
  const [tilt, setTilt] = useState(20); // inclinacion en grados
  const [azimuth, setAzimuth] = useState(180); // 180 = mirando al sur
  const [modulosPorString, setModulosPorString] = useState(10);
  const [strings, setStrings] = useState(2);
  const [precioKwh, setPrecioKwh] = useState(0.15); // tarifa electrica del usuario
  const [costoInstalacion, setCostoInstalacion] = useState(3000);

  // --- Paneles disponibles y cuales estan marcados ---
  const [paneles, setPaneles] = useState<PanelOpcion[]>([]);
  const [seleccionados, setSeleccionados] = useState<Set<string>>(new Set());

  // --- Estado de la simulacion ---
  const [simulando, setSimulando] = useState(false);
  const [error, setError] = useState("");
  const [respuesta, setRespuesta] = useState<RespuestaSimulacion | null>(null);

  // Al abrir la app, pedimos la lista de paneles al backend.
  // (La primera vez puede tardar ~40s porque el backend gratis "despierta".)
  const [cargandoPaneles, setCargandoPaneles] = useState(true);
  useEffect(() => {
    fetch(`${API_URL}/api/panels`)
      .then((res) => res.json())
      .then((data) => {
        setPaneles(data.paneles);
        // Marcamos todos por defecto para comparar de una vez.
        setSeleccionados(new Set(data.paneles.map((p: PanelOpcion) => p.clave_cec)));
      })
      .catch(() => setError("No se pudo conectar con el backend. Refresca en unos segundos."))
      .finally(() => setCargandoPaneles(false));
  }, []);

  // Marca o desmarca un panel de la comparacion.
  function alternarPanel(clave: string) {
    const nuevo = new Set(seleccionados);
    if (nuevo.has(clave)) nuevo.delete(clave);
    else nuevo.add(clave);
    setSeleccionados(nuevo);
  }

  // Cambia el precio de un panel (editable por el usuario).
  function cambiarPrecio(clave: string, precio: number) {
    setPaneles(paneles.map((p) => (p.clave_cec === clave ? { ...p, precio_por_panel: precio } : p)));
  }

  // Llama al backend para simular los paneles marcados.
  async function simular() {
    setError("");
    setRespuesta(null);
    setSimulando(true);
    try {
      const res = await fetch(`${API_URL}/api/simulate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tilt,
          azimuth,
          modulos_por_string: modulosPorString,
          strings,
          precio_kwh: precioKwh,
          costo_instalacion: costoInstalacion,
          paneles: paneles.filter((p) => seleccionados.has(p.clave_cec)),
        }),
      });
      if (!res.ok) {
        const detalle = await res.json().catch(() => null);
        throw new Error(detalle?.detail || "Error en la simulación.");
      }
      setRespuesta(await res.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error de conexión con el backend.");
    } finally {
      setSimulando(false);
    }
  }

  const numPaneles = modulosPorString * strings;

  return (
    <div className="min-h-screen bg-slate-50 p-4 pb-10">
      <div className="max-w-md mx-auto space-y-4">
        {/* Cabecera */}
        <header className="text-center pt-2">
          <h1 className="text-2xl font-bold text-slate-800">☀️ Diseño Solar</h1>
          <p className="text-sm text-slate-500">Fase 1 — simulación y comparación</p>
        </header>

        {/* Formulario del sistema */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-bold text-slate-800">Tu sistema</h2>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs text-slate-500">Inclinación (°)</span>
              <input
                type="number"
                value={tilt}
                min={0}
                max={90}
                onChange={(e) => setTilt(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border-slate-300 border p-2 text-base"
              />
            </label>
            <label className="block">
              <span className="text-xs text-slate-500">Orientación (° · 180=Sur)</span>
              <input
                type="number"
                value={azimuth}
                min={0}
                max={360}
                onChange={(e) => setAzimuth(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border-slate-300 border p-2 text-base"
              />
            </label>
            <label className="block">
              <span className="text-xs text-slate-500">Paneles por string</span>
              <input
                type="number"
                value={modulosPorString}
                min={1}
                max={30}
                onChange={(e) => setModulosPorString(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border-slate-300 border p-2 text-base"
              />
            </label>
            <label className="block">
              <span className="text-xs text-slate-500">Strings (filas)</span>
              <input
                type="number"
                value={strings}
                min={1}
                max={20}
                onChange={(e) => setStrings(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border-slate-300 border p-2 text-base"
              />
            </label>
            <label className="block">
              <span className="text-xs text-slate-500">Precio del kWh ($)</span>
              <input
                type="number"
                value={precioKwh}
                min={0}
                step={0.01}
                onChange={(e) => setPrecioKwh(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border-slate-300 border p-2 text-base"
              />
            </label>
            <label className="block">
              <span className="text-xs text-slate-500">Costo instalación ($)</span>
              <input
                type="number"
                value={costoInstalacion}
                min={0}
                step={100}
                onChange={(e) => setCostoInstalacion(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border-slate-300 border p-2 text-base"
              />
            </label>
          </div>

          <p className="text-xs text-slate-500">
            Total: <b>{numPaneles} paneles</b> ({modulosPorString} × {strings})
          </p>
        </div>

        {/* Seleccion de paneles a comparar */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-3">
          <h2 className="font-bold text-slate-800">Paneles a comparar</h2>

          {cargandoPaneles && (
            <p className="text-sm text-slate-500">
              Cargando paneles… (la primera vez puede tardar ~40 seg mientras el servidor despierta)
            </p>
          )}

          {paneles.map((p) => (
            <div key={p.clave_cec} className="flex items-center gap-3 border rounded-xl p-3">
              <input
                type="checkbox"
                checked={seleccionados.has(p.clave_cec)}
                onChange={() => alternarPanel(p.clave_cec)}
                className="w-5 h-5 accent-amber-500 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 truncate">{p.nombre}</p>
                <label className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  $/panel:
                  <input
                    type="number"
                    value={p.precio_por_panel}
                    min={0}
                    onChange={(e) => cambiarPrecio(p.clave_cec, Number(e.target.value))}
                    className="w-24 rounded border border-slate-300 p-1 text-sm"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>

        {/* Boton Simular */}
        <button
          onClick={simular}
          disabled={simulando || seleccionados.size === 0}
          className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 text-white font-bold py-3 rounded-2xl shadow transition"
        >
          {simulando ? "Simulando… ⏳" : "Simular ⚡"}
        </button>

        {/* Errores */}
        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 rounded-xl p-3 text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Resultados */}
        {respuesta && <Resultados datos={respuesta} />}
      </div>
    </div>
  );
}
