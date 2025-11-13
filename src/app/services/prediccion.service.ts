import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfaz que representa una predicción
export interface Prediccion {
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

@Injectable({
  providedIn: 'root'
})
export class PrediccionService {
  private baseUrl = 'http://localhost:9090/api/ia';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene predicciones de todos los productos
   * @param dias
   */
  getPredicciones(dias: number = 7): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.baseUrl}/predicciones?dias=${dias}`);
  }

  /**
   * Obtiene la predicción de un producto específico
   * @param productoId
   */
  getPrediccionProducto(productoId: number): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.baseUrl}/prediccion/${productoId}`);
  }


  testPredicciones(): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.baseUrl}/test`);
  }
}
