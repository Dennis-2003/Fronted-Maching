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
export class SedeService {  // ✅ Usa PascalCase: SedeService (Angular lo recomienda)
  private apiUrl = 'http://localhost:9090/api/sedes';

  constructor(private http: HttpClient) {}

  getSedes(): Observable<Sede[]> {
    return this.http.get<Sede[]>(this.apiUrl).pipe(
      map(res => {
        // Si usas HAL (Spring HATEOAS), desanida la respuesta:
        const sedesObj = (res as any)._embedded ? (res as any)._embedded.sedeList : res;
        return Array.isArray(sedesObj) ? sedesObj : Object.values(sedesObj);
      })
    );
  }
}
