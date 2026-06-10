# Motor de simulacion solar usando pvlib (NUNCA escribimos fisica solar propia).
# Replica la logica ya validada: ModelChain + base CEC + TMY.

import os

import pvlib
from pvlib.iotools import read_tmy3
from pvlib.location import Location
from pvlib.modelchain import ModelChain
from pvlib.pvsystem import PVSystem
from pvlib.temperature import TEMPERATURE_MODEL_PARAMETERS

# --- Bases de datos reales de pvlib (se cargan UNA vez al arrancar) ---
# ~21,500 paneles y ~3,200 inversores medidos por el laboratorio CEC.
cec_modules = pvlib.pvsystem.retrieve_sam('CECMod')
cec_inverters = pvlib.pvsystem.retrieve_sam('CECInverter')

# Inversor fijo para todas las comparaciones (asi comparamos solo paneles).
INVERSOR = cec_inverters['SMA_America__SB10000TL_US__240V_']

# Parametros termicos: panel sobre estructura abierta (caso tipico de techo).
TEMP_PARAMS = TEMPERATURE_MODEL_PARAMETERS['sapm']['open_rack_glass_glass']

# Paneles de arranque (claves CEC reales, verificadas al construir la app).
PANELES_INICIALES = [
    {
        "nombre": "Canadian Solar 350W (CS3U-350MS)",
        "clave_cec": "Canadian_Solar_Inc__CS3U_350MS_AG",
        "precio_por_panel": 175.0,
    },
    {
        "nombre": "LG 400W (LG400N2C-A5)",
        "clave_cec": "LG_Electronics_Inc__LG400N2C_A5",
        "precio_por_panel": 230.0,
    },
    {
        "nombre": "Jinko Solar 400W (JKM400M-72L)",
        "clave_cec": "Jinko_Solar__Co___Ltd_JKM400M_72L",
        "precio_por_panel": 195.0,
    },
]


def cargar_tmy_ejemplo():
    """Carga el año meteorologico tipico (TMY) de EJEMPLO que trae pvlib.

    Es de Greensboro, Carolina del Norte (EE.UU.). Sirve para probar la app;
    en la Fase 2 se reemplaza por el clima real del sitio (NREL NSRDB).
    Devuelve (datos_horarios, metadatos_del_sitio).
    """
    ruta = os.path.join(os.path.dirname(pvlib.__file__), 'data', '723170TYA.CSV')
    tmy, meta = read_tmy3(ruta, coerce_year=1990, map_variables=True)
    return tmy, meta


def simular_panel(clave_cec, tilt, azimuth, modulos_por_string, strings,
                  tmy, lat, lon, tz):
    """Simula UN panel con pvlib y devuelve la energia anual en kWh.

    Esta es la logica validada: PVSystem + ModelChain hora a hora (8760 horas).
    """
    module = cec_modules[clave_cec]

    system = PVSystem(
        surface_tilt=tilt,
        surface_azimuth=azimuth,           # 180 = mirando al sur
        module_parameters=module,
        inverter_parameters=INVERSOR,
        temperature_model_parameters=TEMP_PARAMS,
        modules_per_string=modulos_por_string,
        strings_per_inverter=strings,
    )

    mc = ModelChain(
        system,
        Location(lat, lon, tz=tz),
        aoi_model='physical',       # perdidas por angulo de incidencia (fisico)
        spectral_model='no_loss',   # sin modelo espectral (estandar para CEC)
    )
    mc.run_model(tmy)

    energia_anual_kwh = float(mc.results.ac.clip(lower=0).sum() / 1000.0)

    n_paneles = modulos_por_string * strings
    kw_dc = float(module['STC']) * n_paneles / 1000.0
    return energia_anual_kwh, kw_dc, n_paneles


def calcular_financieros(kwh_anio, precio_kwh, costo_total):
    """Proyeccion a 25 años con degradacion 0.5%/año e inflacion energia 4%/año.

    - payback: primer año donde el ahorro acumulado cubre el costo total.
    - ROI: ganancia neta a 25 años como % del costo.
    """
    DEGRADACION = 0.005   # el panel produce 0.5% menos cada año
    INFLACION = 0.04      # la electricidad sube 4% cada año

    ahorro_acumulado = 0.0
    ahorro_ano1 = 0.0
    payback = None

    for ano in range(1, 26):
        produccion = kwh_anio * (1 - DEGRADACION) ** (ano - 1)
        precio = precio_kwh * (1 + INFLACION) ** (ano - 1)
        ahorro = produccion * precio
        if ano == 1:
            ahorro_ano1 = ahorro
        ahorro_acumulado += ahorro
        if payback is None and ahorro_acumulado >= costo_total:
            payback = ano

    roi_25 = (ahorro_acumulado - costo_total) / costo_total * 100.0 if costo_total > 0 else 0.0

    return {
        "ahorro_ano1": round(ahorro_ano1, 2),
        "payback_anos": payback,            # None = no se recupera en 25 años
        "roi_25": round(roi_25, 1),
        "ahorro_25_anos": round(ahorro_acumulado, 2),
    }
