import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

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
  precioCompra: number;  // obligatorio para cálculo de ganancia
  precioVenta: number;
  stock: number;
  stockMinimo: number;
}

// Extiende DetalleVentaDTO para incluir precioCompra
export interface DetalleVentaDTO {
  id?: number;
  productoId: number;
  nombreProducto?: string;
  cantidad: number;
  precioUnitario: number;
  precioCompra?: number; // nuevo campo
  subtotal: number;
}

export interface VentaRequest {
  clienteId?: number;
  clienteNombre?: string;
  clienteEmail?: string;
  clienteTelefono?: string;
  usuarioId: number;
  sedeId: number;
  detalles: DetalleVentaDTO[];
}

// Respuesta de ventas para frontend
export interface VentaConDetalles {
  id: number;
  fecha: string;
  total: number;

  clienteId?: number | null;
  nombreCliente?: string;
  emailCliente?: string;

  usuarioId?: number | null;
  nombreUsuario?: string;
  emailUsuario?: string;

  sedeId?: number | null;
  nombreSede?: string;
  direccionSede?: string;

  detalles: DetalleVentaDTO[]; // ahora cada detalle puede incluir precioCompra
}

// =====================================

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private apiUrl = 'http://localhost:9090/api/ventas';
  private apiUrlProductos = 'http://localhost:9090/api/productos';

  constructor(private http: HttpClient) {}

  // Clientes
  getClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.apiUrl}/clientes`);
  }

  crearCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(`${this.apiUrl}/clientes`, cliente);
  }

  // Productos
  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrlProductos);
  }

  // Ventas
  registrarVenta(venta: VentaRequest): Observable<VentaConDetalles> {
    return this.http.post<VentaConDetalles>(this.apiUrl, venta);
  }

  listarVentas(): Observable<VentaConDetalles[]> {
    return this.http.get<{ _embedded: { ventaConDetallesDTOList: VentaConDetalles[] } }>(this.apiUrl)
      .pipe(
        map(res => res._embedded?.ventaConDetallesDTOList ?? [])
      );
  }

  listarVentasPorSede(sedeId: number): Observable<VentaConDetalles[]> {
    return this.http.get<VentaConDetalles[]>(`${this.apiUrl}/sede/${sedeId}`);
  }

  eliminarVenta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  obtenerResumenVentas(): Observable<{ totalVentas: number; montoTotal: number }> {
    return this.http.get<{ totalVentas: number; montoTotal: number }>(`${this.apiUrl}/resumen`);
  }

  listarVentasPorFecha(inicio: string, fin: string): Observable<VentaConDetalles[]> {
    return this.http.get<VentaConDetalles[]>(`${this.apiUrl}/fecha?inicio=${inicio}&fin=${fin}`);
  }
}
