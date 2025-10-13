import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// 🔹 Estructura esperada por el backend
export interface VentaRequest {
  clienteId: number;
  usuarioId?: number;
  sedeId?: number;
  detalles: { productoId: number; cantidad: number }[];
}

@Injectable({
  providedIn: 'root'
})
export class VentasService {

  private apiUrl = 'http://localhost:9090/api/ventas';

  constructor(private http: HttpClient) { }

  // 🟢 Listar todas las ventas
  listarVentas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // 🟢 Obtener venta por ID
  obtenerVenta(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // 🟢 Registrar una nueva venta
  registrarVenta(venta: VentaRequest): Observable<any> {
    return this.http.post<any>(this.apiUrl, venta);
  }

  // 🟢 Eliminar una venta
  eliminarVenta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
