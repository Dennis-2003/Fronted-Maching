import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DetalleVentaRequest {
  productoId: number;
  cantidad: number;
  precioUnitario: number;
}

export interface VentaRequest {
  clienteId?: number;             // Cliente existente
  clienteNombre?: string;         // Nuevo cliente (si no existe)
  clienteEmail?: string;
  clienteTelefono?: string;
  usuarioId: number;
  sedeId?: number;
  detalles: DetalleVentaRequest[];
}

@Injectable({
  providedIn: 'root'
})
export class VentaService {
  private apiUrl = 'http://localhost:9090/api/ventas';

  constructor(private http: HttpClient) {}

  /**
   * Listar todas las ventas registradas
   */
  listarVentas(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  /**
   * Crear una nueva venta (con cliente obligatorio)
   */
  crearVenta(venta: VentaRequest): Observable<any> {
    // Validar que exista cliente antes de enviar al backend
    if (!venta.clienteId && !venta.clienteNombre) {
      throw new Error('La venta debe tener un cliente existente o uno nuevo.');
    }
    return this.http.post(this.apiUrl, venta);
  }

  /**
   * Eliminar una venta por su ID
   */
  eliminarVenta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Buscar ventas por cliente (opcional, para futuras mejoras)
   */
  buscarVentasPorCliente(clienteId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/cliente/${clienteId}`);
  }
}
