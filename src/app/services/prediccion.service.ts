import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Estructura interna (producto)
export interface PrediccionProducto {
  producto_id: number;
  nombre_producto: string;
  ventas_pasadas: number;
  proyeccion_futura: number;
  porcentaje_crecimiento: number;
  ganancia_estimada: number;
  nivel_confianza: string;
  yhat_lower: number;
  yhat_upper: number;
}

// Estructura de cada sede
export interface PrediccionSede {
  sede_id: number;
  sede_nombre: string;
  productos: PrediccionProducto[];
}

// Estructura total que devuelve el backend
export interface PrediccionResponse {
  fecha_prediccion: string;
  sedes: PrediccionSede[];
}

@Injectable({
  providedIn: 'root'
})
export class PrediccionService {

  private baseUrl = 'http://localhost:9090/api/ia';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene predicciones por días para un producto
   * BACKEND devuelve OBJETO, no lista
   */
  getPredicciones(dias: number, productoId: number): Observable<PrediccionResponse> {
    return this.http.get<PrediccionResponse>(
      `${this.baseUrl}/predicciones/${dias}?productoId=${productoId}`
    );
  }

  testPredicciones(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/test`);
  }
}
