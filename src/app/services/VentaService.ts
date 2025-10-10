import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Venta {
  id?: number;
  fecha?: string;
  total: number;
  cliente?: any;
  usuario?: any;
  sede?: any;
}

export interface VentaRequest {
  clienteId: number;
  usuarioId: number;
  sedeId: number;
  detalles: any[];
}

@Injectable({
  providedIn: 'root'
})
export class VentaService {

  private apiUrl = 'http://localhost:8080/api/ventas';

  constructor(private http: HttpClient) {}

  listarVentas(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.apiUrl);
  }

  obtenerVenta(id: number): Observable<Venta> {
    return this.http.get<Venta>(`${this.apiUrl}/${id}`);
  }

  crearVenta(request: VentaRequest): Observable<Venta> {
    return this.http.post<Venta>(`${this.apiUrl}/crear`, request);
  }

  eliminarVenta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
