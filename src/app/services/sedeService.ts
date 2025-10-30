import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Sede {
  id?: number;
  nombre: string;
  direccion?: string;
  telefono?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SedeService {
  private apiUrl = 'http://localhost:9090/api/sedes';

  constructor(private http: HttpClient) {}

  // 🔹 Obtener todas las sedes (mantiene tu versión original que funciona)
  getSedes(): Observable<Sede[]> {
    return this.http.get<Sede[]>(this.apiUrl).pipe(
      map(res => {
        const sedesObj = (res as any)._embedded ? (res as any)._embedded.sedeList : res;
        return Array.isArray(sedesObj) ? sedesObj : Object.values(sedesObj);
      })
    );
  }

  // 🔹 Crear una nueva sede
  createSede(sede: Sede): Observable<Sede> {
    return this.http.post<Sede>(this.apiUrl, sede);
  }

  // 🔹 Actualizar una sede existente
  updateSede(id: number, sede: Sede): Observable<Sede> {
    return this.http.put<Sede>(`${this.apiUrl}/${id}`, sede);
  }

  // 🔹 Eliminar una sede por ID
  deleteSede(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
