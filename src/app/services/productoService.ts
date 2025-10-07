import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Producto {
  id?: number;
  nombre: string;
  descripcion?: string;
  precioCompra?: number;
  precioVenta?: number;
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

  getProductos(): Observable<Producto[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        console.log('📦 Respuesta completa del backend:', res);

        // ✅ Caso 1: backend devuelve "_incorporado" con "lista de productos"
        if (res._incorporado && res._incorporado['lista de productos']) {
          const productos = res._incorporado['lista de productos'];

          // Normalizamos los nombres de campos
          return productos.map((p: any) => ({
            id: p.id,
            nombre: p.nombre,
            descripcion: p.descripcion,
            precioCompra: p.precioCompra,
            precioVenta: p.precioVenta,
            stock: p.existencias, // 👈 backend usa "existencias"
            stockMinimo: p.stockMinimo,
            categoria: p.categoria,
            sede: p.sede
          }));
        }

        // ✅ Caso 2: formato HAL estándar
        if (res._embedded && res._embedded.productoList) {
          return res._embedded.productoList;
        }

        // Si no hay productos
        return [];
      })
    );
  }

  crearProducto(producto: any): Observable<any> {
    return this.http.post(this.apiUrl, producto);
  }

  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  actualizarProducto(id: number, producto: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, producto);
  }
}
