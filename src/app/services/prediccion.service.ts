import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Prediccion {
  productoId: number;
  nombreProducto: string;
  ventasPasadas: number;
  proyeccionFutura: number;
}

@Injectable({
  providedIn: 'root'
})
export class PrediccionService {

  private apiUrl = 'http://localhost:9090/api/predicciones';

  constructor(private http: HttpClient) { }

  // Obtener predicciones por número de días
  obtenerPredicciones(dias: number): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.apiUrl}/${dias}`);
  }

  // Obtener predicciones por defecto (7 días)
  obtenerPrediccionesPorDefecto(): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(this.apiUrl);
  }
}
