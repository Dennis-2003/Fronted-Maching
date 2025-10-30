import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Producto } from './productoService';
import { Sede } from './sedeService';

export interface Prediccion {
  id?: number;
  producto: Producto;
  sede: Sede;
  fechaPrediccion: string;
  cantidadPredicha: number;
}

@Injectable({
  providedIn: 'root'
})
export class PrediccionService {
  private apiUrl = 'http://localhost:9090/api/predicciones';

  constructor(private http: HttpClient) {}

  /** 🔹 Listar todas las predicciones */
  getPredicciones(): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(this.apiUrl).pipe(
      map((res: any) =>
        res._embedded ? res._embedded.prediccionList : res
      )
    );
  }

  /** 🔹 Crear predicción */
  createPrediccion(prediccion: Prediccion): Observable<Prediccion> {
    return this.http.post<Prediccion>(this.apiUrl, prediccion);
  }

  /** 🔹 Actualizar predicción */
  updatePrediccion(id: number, prediccion: Prediccion): Observable<Prediccion> {
    return this.http.put<Prediccion>(`${this.apiUrl}/${id}`, prediccion);
  }

  /** 🔹 Eliminar predicción */
  deletePrediccion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /** 🔹 Filtrar por producto */
  getByProducto(productoId: number): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.apiUrl}/producto/${productoId}`).pipe(
      map((res: any) => res._embedded ? res._embedded.prediccionList : res)
    );
  }

  /** 🔹 Filtrar por sede */
  getBySede(sedeId: number): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.apiUrl}/sede/${sedeId}`).pipe(
      map((res: any) => res._embedded ? res._embedded.prediccionList : res)
    );
  }

  /** 🔹 Filtrar por fecha */
  getByFecha(fecha: string): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.apiUrl}/fecha/${fecha}`).pipe(
      map((res: any) => res._embedded ? res._embedded.prediccionList : res)
    );
  }
}
