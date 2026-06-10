// Muestra los resultados de la simulacion: aviso de clima,
// tabla comparativa y graficas de barras (kWh/año y ROI).
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { RespuestaSimulacion } from "../types";

// Formatea numeros con separador de miles para leer facil.
const num = (n: number) => n.toLocaleString("es", { maximumFractionDigits: 0 });

export default function Resultados({ datos }: { datos: RespuestaSimulacion }) {
  // Nombre corto para que quepa en el eje de la grafica del telefono.
  const datosGrafica = datos.resultados.map((r) => ({
    ...r,
    etiqueta: r.nombre.split(" ").slice(0, 2).join(" "),
  }));

  return (
    <div className="space-y-4">
      {/* Aviso honesto cuando el clima NO es del sitio real */}
      {datos.clima.es_ejemplo && (
        <div className="bg-amber-50 border border-amber-300 text-amber-800 rounded-xl p-3 text-sm">
          ⚠️ {datos.clima.aviso}
        </div>
      )}

      {/* Tabla comparativa (se desliza de lado en pantalla chica) */}
      <div className="bg-white rounded-2xl shadow p-4">
        <h2 className="font-bold text-slate-800 mb-3">Comparación de paneles</h2>
        <div className="overflow-x-auto -mx-1">
          <table className="w-full text-sm whitespace-nowrap">
            <thead>
              <tr className="text-left text-slate-500 border-b">
                <th className="py-2 pr-3">Panel</th>
                <th className="py-2 pr-3">kW</th>
                <th className="py-2 pr-3">kWh/año</th>
                <th className="py-2 pr-3">kWh/kW</th>
                <th className="py-2 pr-3">Costo</th>
                <th className="py-2 pr-3">Ahorro año 1</th>
                <th className="py-2 pr-3">Payback</th>
                <th className="py-2">ROI 25a</th>
              </tr>
            </thead>
            <tbody>
              {datos.resultados.map((r) => (
                <tr key={r.clave_cec} className="border-b last:border-0">
                  <td className="py-2 pr-3 font-medium text-slate-700">{r.nombre}</td>
                  <td className="py-2 pr-3">{r.kw_dc}</td>
                  <td className="py-2 pr-3">{num(r.kwh_anio)}</td>
                  <td className="py-2 pr-3">{num(r.kwh_por_kw)}</td>
                  <td className="py-2 pr-3">${num(r.costo_total)}</td>
                  <td className="py-2 pr-3">${num(r.ahorro_ano1)}</td>
                  <td className="py-2 pr-3">
                    {r.payback_anos ? `${r.payback_anos} años` : "> 25 años"}
                  </td>
                  <td className="py-2 font-semibold text-green-700">{r.roi_25}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grafica: energia anual */}
      <div className="bg-white rounded-2xl shadow p-4">
        <h2 className="font-bold text-slate-800 mb-3">Energía anual (kWh/año)</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={datosGrafica}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="etiqueta" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} width={50} />
            <Tooltip formatter={(v) => num(Number(v)) + " kWh"} />
            <Bar dataKey="kwh_anio" fill="#f59e0b" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Grafica: retorno de inversion a 25 años */}
      <div className="bg-white rounded-2xl shadow p-4">
        <h2 className="font-bold text-slate-800 mb-3">ROI a 25 años (%)</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={datosGrafica}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="etiqueta" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} width={50} />
            <Tooltip formatter={(v) => num(Number(v)) + " %"} />
            <Bar dataKey="roi_25" fill="#16a34a" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
