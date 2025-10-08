import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Proveedor {
  id?: number;
  nombre: string;
  ruc: string;
  telefono: string;
  direccion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProveedorService {
  private apiUrl = 'http://localhost:9090/api/proveedores';

  constructor(private http: HttpClient) {}

  getProveedores(): Observable<Proveedor[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        const proveedores = res._embedded?.proveedorList ?? [];
        return proveedores.map((p: any) => ({
          id: p.id,
          nombre: p.nombre,
          ruc: p.ruc,
          telefono: p.telefono,
          direccion: p.direccion
        }));
      })
    );
  }

  agregarProveedor(proveedor: Proveedor): Observable<Proveedor> {
    return this.http.post<Proveedor>(this.apiUrl, proveedor);
  }

  eliminarProveedor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

