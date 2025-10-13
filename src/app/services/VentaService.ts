import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfaces para la estructura de datos
export interface DetalleVenta {
  productoId: number;
  cantidad: number;
  precioVenta: number;
  subtotal: number;
}

export interface VentaRequest {
  clienteId: number;
  total: number;
  detalles: DetalleVenta[];
}

export interface VentaResponse {
  id?: number;
  fecha?: string;
  total: number;
  cliente?: { id: number; nombre: string };
  detalles?: DetalleVenta[];
}

@Injectable({
  providedIn: 'root'
})
export class VentaService {

  private apiUrl = 'http://localhost:9090/api/ventas';

  constructor(private http: HttpClient) {}

  // 🔹 Registrar una nueva venta
  registrarVenta(venta: VentaRequest): Observable<VentaResponse> {
    return this.http.post<VentaResponse>(this.apiUrl, venta);
  }

  // 🔹 Listar todas las ventas
  listarVentas(): Observable<VentaResponse[]> {
    return this.http.get<VentaResponse[]>(this.apiUrl);
  }

  // 🔹 Obtener una venta por su ID
  obtenerVentaPorId(id: number): Observable<VentaResponse> {
    return this.http.get<VentaResponse>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Eliminar una venta
  eliminarVenta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
