import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

// ✅ Interfaz del producto
export interface Producto {
  id?: number;
  nombre: string;
  descripcion?: string;
  precioCompra?: number;
  precioVenta: number; // 🔹 Obligatorio, evita errores de undefined
  stock: number;
  stockMinimo?: string;
  categoria?: { id?: number; nombre?: string };
  sede?: { id?: number; nombre?: string };
}

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:9090/api/productos';

  constructor(private http: HttpClient) {}

  // 🔹 Crear un nuevo producto
  crearProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, producto);
  }

  // 🔹 Eliminar producto por ID
  eliminarProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Obtener producto por ID
  obtenerProductoPorId(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Listar productos (autoajustado a la estructura del backend)
  listarProductos(): Observable<Producto[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        // 🧩 1. Estructura con "_incorporado"
        if (res._incorporado && res._incorporado['lista de productos']) {
          return res._incorporado['lista de productos'].map((p: any) => this.mapProducto(p));
        }

        // 🧩 2. Estructura HAL con "_embedded"
        if (res._embedded && res._embedded.productoList) {
          return res._embedded.productoList.map((p: any) => this.mapProducto(p));
        }

        // 🧩 3. Array plano
        if (Array.isArray(res)) {
          return res.map((p: any) => this.mapProducto(p));
        }

        return [];
      })
    );
  }

  // 🧩 Mapeo seguro de producto (convierte campos según backend)
  private mapProducto(p: any): Producto {
    return {
      id: p.id,
      nombre: p.nombre,
      descripcion: p.descripcion,
      precioCompra: p.precioCompra ?? 0,
      precioVenta: p.precioVenta ?? 0,
      stock: p.existencias ?? p.stock ?? 0,
      stockMinimo: p.stockMinimo,
      categoria: p.categoria,
      sede: p.sede
    };
  }
}
