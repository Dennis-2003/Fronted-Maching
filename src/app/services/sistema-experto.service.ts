// services/sistema-experto.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PrediccionService } from './prediccion.service';

// Interfaces para tipado fuerte
export interface Alerta {
  accion: string;
  mensaje: string;
  severidad: 'ALTA' | 'MEDIA' | 'BAJA' | 'CRITICA';
  tipo: string;
}

export interface Recomendacion {
  alertas: Alerta[];
  categoria_demanda: string;
  costo_pedido_estimado: number;
  demanda_esperada_calculada: number;
  demanda_promedio_real: number;
  dias_cobertura_actual: number;
  dias_cobertura_recomendado: number;
  fuente_datos: string;
  justificacion: string;
  nombre_producto: string;
  pedido_recomendado: number;
  prioridad: number;
  producto_id: number;
  sede_id: number;
  sede_nombre: string;
  stock_actual: number;
  stock_minimo: number;
  stock_recomendado: number;
  ventas_reales_30d: number;
}

export interface EstadisticasRecomendaciones {
  descripcion: string;
  fecha_actualizacion: string;
  reglas_abastecimiento: any;
  umbrales_alertas: any;
  version: string;
}

export interface RecomendacionesResponse {
  estadisticas: EstadisticasRecomendaciones;
  fecha_generacion: string;
  recomendaciones: Recomendacion[];
  sede_filtrada: string;
  total_recomendaciones: number;
}

@Injectable({
  providedIn: 'root'
})
export class SistemaExpertoService {
  constructor(private prediccionService: PrediccionService) {}

  getRecomendaciones(): Observable<RecomendacionesResponse> {
    return this.prediccionService.getRecomendacionesSistemaExperto();
  }

  getEstadisticas(): Observable<RecomendacionesResponse> {
    return this.prediccionService.getEstadisticasSistemaExperto();
  }

  getAlertas(): Observable<RecomendacionesResponse> {
    return this.prediccionService.getRecomendacionesSistemaExperto(); // Usa el mismo endpoint
  }

  testAlertas(): Observable<any> {
    return this.prediccionService.testAlertasSistemaExperto();
  }
}
