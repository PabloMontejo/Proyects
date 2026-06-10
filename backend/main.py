# Backend de la app de diseño solar (FastAPI).
# Fase 1: simulacion con pvlib + comparacion de paneles + financieros.
# El clima es el TMY de EJEMPLO de pvlib (en la Fase 2 vendra el clima real).

from typing import List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import simulador

app = FastAPI(title="Solar Design API")

# CORS: permite que el frontend (en Vercel) pueda llamar a esta API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/ping")
def ping():
    # Respuesta simple para confirmar que el backend funciona.
    return {"status": "ok", "message": "Backend funcionando"}


@app.get("/api/panels")
def listar_paneles():
    """Paneles de arranque para mostrar en el formulario (precio editable)."""
    return {"paneles": simulador.PANELES_INICIALES}


# --- Modelos de datos de la peticion de simulacion ---

class PanelEntrada(BaseModel):
    nombre: str
    clave_cec: str
    precio_por_panel: float = Field(ge=0)


class SimulacionEntrada(BaseModel):
    # lat/lon son opcionales en la Fase 1: usamos el sitio del TMY de ejemplo.
    lat: Optional[float] = None
    lon: Optional[float] = None
    tilt: float = Field(ge=0, le=90)          # inclinacion del panel (grados)
    azimuth: float = Field(ge=0, le=360)      # orientacion (180 = sur)
    modulos_por_string: int = Field(ge=1, le=30)
    strings: int = Field(ge=1, le=20)
    precio_kwh: float = Field(gt=0)           # lo escribe el usuario (su tarifa)
    costo_instalacion: float = Field(ge=0)    # mano de obra, inversor, cables...
    paneles: List[PanelEntrada]


@app.post("/api/simulate")
def simular(entrada: SimulacionEntrada):
    """Simula cada panel seleccionado y devuelve la comparativa completa."""
    if not entrada.paneles:
        raise HTTPException(status_code=400, detail="Selecciona al menos un panel.")

    # Fase 1: clima de ejemplo de pvlib (Greensboro, EE.UU.).
    tmy, meta = simulador.cargar_tmy_ejemplo()
    lat = meta['latitude']
    lon = meta['longitude']
    tz = f"Etc/GMT+{int(-meta['TZ'])}"  # convierte el offset del TMY a zona horaria

    resultados = []
    for panel in entrada.paneles:
        if panel.clave_cec not in simulador.cec_modules.columns:
            raise HTTPException(
                status_code=400,
                detail=f"Panel no encontrado en la base CEC: {panel.clave_cec}",
            )

        kwh_anio, kw_dc, n_paneles = simulador.simular_panel(
            clave_cec=panel.clave_cec,
            tilt=entrada.tilt,
            azimuth=entrada.azimuth,
            modulos_por_string=entrada.modulos_por_string,
            strings=entrada.strings,
            tmy=tmy,
            lat=lat,
            lon=lon,
            tz=tz,
        )

        costo_total = entrada.costo_instalacion + panel.precio_por_panel * n_paneles
        fin = simulador.calcular_financieros(kwh_anio, entrada.precio_kwh, costo_total)

        resultados.append({
            "nombre": panel.nombre,
            "clave_cec": panel.clave_cec,
            "n_paneles": n_paneles,
            "kw_dc": round(kw_dc, 2),
            "kwh_anio": round(kwh_anio, 0),
            "kwh_por_kw": round(kwh_anio / kw_dc, 0) if kw_dc > 0 else 0,
            "costo_total": round(costo_total, 2),
            **fin,
        })

    return {
        "resultados": resultados,
        # Aviso honesto: estos datos de clima NO son del sitio del usuario.
        "clima": {
            "fuente": "TMY de ejemplo de pvlib (Greensboro, NC, EE.UU.)",
            "es_ejemplo": True,
            "aviso": "Datos de clima de EJEMPLO, no de tu ubicación real. El clima real llega en la Fase 2.",
        },
    }
