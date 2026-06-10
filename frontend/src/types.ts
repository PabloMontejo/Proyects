// Tipos compartidos: describen los datos que viajan entre frontend y backend.

// Un panel que se puede elegir en el formulario.
export interface PanelOpcion {
  nombre: string;
  clave_cec: string;
  precio_por_panel: number;
}

// Resultado de la simulacion de UN panel (lo que devuelve el backend).
export interface ResultadoPanel {
  nombre: string;
  clave_cec: string;
  n_paneles: number;
  kw_dc: number;
  kwh_anio: number;
  kwh_por_kw: number;
  costo_total: number;
  ahorro_ano1: number;
  payback_anos: number | null; // null = no se recupera en 25 años
  roi_25: number;
  ahorro_25_anos: number;
}

// Informacion sobre el clima usado en la simulacion.
export interface InfoClima {
  fuente: string;
  es_ejemplo: boolean;
  aviso: string;
}

// Respuesta completa del endpoint /api/simulate.
export interface RespuestaSimulacion {
  resultados: ResultadoPanel[];
  clima: InfoClima;
}
