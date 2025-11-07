import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

// ======= Interfaces del modelo =======
export interface Cliente {
  id?: number;
  nombre: string;
  email?: string;
  telefono?: string;
}

export interface Producto {
  id: number;
  nombre: string;
  precioCompra?: number;
  precioVenta: number;
  stock: number;
  stockMinimo: number;
}

export interface DetalleVentaRequest {
  productoId: number;
  cantidad: number;
  precioUnitario: number;
}

export interface VentaRequest {
  clienteId?: number;
  clienteNombre?: string;
  clienteEmail?: string;
  clienteTelefono?: string;
  usuarioId: number;
  sedeId: number;
  detalles: DetalleVentaRequest[];
}

export interface VentaResponse {
  id: number;
  fecha: string;
  total: number;
  cliente: Cliente;
  usuario?: any;
  sede?: any;
  detalles: DetalleVentaRequest[];
}
// =====================================

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private apiUrl = 'http://localhost:9090/api/ventas';

  constructor(private http: HttpClient) {}

  /** 🔹 Obtener todos los clientes */
  getClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.apiUrl}/clientes`);
  }

  /** 🔹 Crear un nuevo cliente */
  crearCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(`${this.apiUrl}/clientes`, cliente);
  }

  /** 🔹 Obtener todos los productos */
  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/productos`);
  }

  /** 🔹 Registrar una nueva venta */
  registrarVenta(venta: VentaRequest): Observable<VentaResponse> {
    if (!venta.usuarioId || !venta.sedeId) {
      throw new Error('usuarioId y sedeId son obligatorios para registrar la venta');
    }
    if (!venta.detalles || venta.detalles.length === 0) {
      throw new Error('La venta debe tener al menos un detalle de producto');
    }
    return this.http.post<VentaResponse>(this.apiUrl, venta);
  }

  /** 🔹 Listar todas las ventas */
  listarVentas(): Observable<VentaResponse[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res._embedded?.ventaList || [])
    );
  }

  /** 🔹 Eliminar una venta */
  eliminarVenta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /** 🔹 Listar ventas por sede */
  listarVentasPorSede(sedeId: number): Observable<VentaResponse[]> {
    return this.http.get<any>(`${this.apiUrl}/sede/${sedeId}`).pipe(
      map(res => res._embedded?.ventaList || [])
    );
  }

  /** 🔹 Filtrar ventas por rango de fechas */
  listarVentasPorFecha(inicio: string, fin: string): Observable<VentaResponse[]> {
    return this.http.get<any>(`${this.apiUrl}/filtrar?inicio=${inicio}&fin=${fin}`).pipe(
      map(res => res._embedded?.ventaList || [])
    );
  }

  /** 🔹 Obtener resumen general de ventas */
  obtenerResumenVentas(): Observable<{ totalVentas: number; montoTotal: number }> {
    return this.http.get<{ totalVentas: number; montoTotal: number }>(`${this.apiUrl}/resumen`).pipe(
      map(res => ({
        totalVentas: res.totalVentas ?? 0,
        montoTotal: res.montoTotal ?? 0
      }))
    );
  }
}
