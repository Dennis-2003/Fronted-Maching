import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface DetalleVenta {
  productoId: number;
  cantidad: number;
  precioUnitario?: number;
  subtotal?: number;
}

export interface Venta {
  id?: number;
  clienteId: number;
  usuarioId: number;
  sedeId: number;
  total: number;
  fecha?: string;
  detalles: DetalleVenta[];
}

@Injectable({
  providedIn: 'root'
})
export class VentasService {

  private apiUrl = 'http://localhost:9090/api/ventas';

  constructor(private http: HttpClient) {}

  listarVentas(): Observable<Venta[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        if (res._incorporado && res._incorporado['lista de ventas']) {
          return res._incorporado['lista de ventas'].map((v: any) => this.mapVenta(v));
        }
        if (res._embedded && res._embedded.ventaList) {
          return res._embedded.ventaList.map((v: any) => this.mapVenta(v));
        }
        if (Array.isArray(res)) {
          return res.map((v: any) => this.mapVenta(v));
        }
        return [];
      })
    );
  }

  obtenerVenta(id: number): Observable<Venta> {
    return this.http.get<Venta>(`${this.apiUrl}/${id}`);
  }

  registrarVenta(venta: Venta): Observable<Venta> {
    const ventaLimpia = {
      ...venta,
      total: venta.total ?? 0,
      detalles: (venta.detalles || []).map(d => ({
        productoId: d.productoId,
        cantidad: d.cantidad,
        precioUnitario: d.precioUnitario ?? 0,
        subtotal: d.subtotal ?? 0
      }))
    };
    return this.http.post<Venta>(this.apiUrl, ventaLimpia);
  }

  eliminarVenta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  private mapVenta(v: any): Venta {
    return {
      id: v.id,
      clienteId: v.clienteId ?? v.cliente?.id ?? 0,
      usuarioId: v.usuarioId ?? v.usuario?.id ?? 0,
      sedeId: v.sedeId ?? v.sede?.id ?? 0,
      total: v.total ?? 0,
      fecha: v.fecha ?? '',
      detalles: (v.detalles || []).map((d: any) => ({
        productoId: d.productoId ?? d.producto?.id ?? 0,
        cantidad: d.cantidad ?? 0,
        precioUnitario: d.precioUnitario ?? d.precioVenta ?? 0,
        subtotal: d.subtotal ?? (d.precioVenta ?? 0) * (d.cantidad ?? 0)
      }))
    };
  }
}
