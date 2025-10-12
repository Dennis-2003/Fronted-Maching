import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable,map } from 'rxjs';

export interface VentaRequest {
  clienteId: number;
  usuarioId: number;
  sedeId: number;
  detalles: { productoId: number; cantidad: number }[];
}

@Injectable({
  providedIn: 'root'
})
export class VentaService {
  private apiUrl = 'http://localhost:9090/api/ventas';

  constructor(private http: HttpClient) {}

  listarVentas(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res._embedded?.ventas || [])
    );
  }

  registrarVenta(venta: VentaRequest): Observable<any> {
    return this.http.post<any>(this.apiUrl, venta);
  }
}
