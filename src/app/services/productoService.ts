import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';

/* Interfaz Producto */
export interface Producto {
  id?: number;
  nombre: string;
  descripcion?: string;
  precioCompra?: number;
  precioVenta: number;
  stock: number;
  stockMinimo?: number | string;
  categoria?: { id?: number; nombre?: string };
  sede?: { id?: number; nombre?: string };
  proveedor?: { id?: number; nombre?: string };
}

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:9090/api/productos';

  constructor(private http: HttpClient) {}

  /* Crear un nuevo producto */
  crearProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, producto);
  }

  /* Eliminar producto por ID */
  eliminarProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /* Obtener producto por ID */
  obtenerProductoPorId(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`);
  }

  /* Listar productos (compatible con Spring HATEOAS) */
  listarProductos(limite: number = 100, pagina: number = 0): Observable<Producto[]> {
    const params = new HttpParams()
      .set('limite', limite.toString())
      .set('pagina', pagina.toString());

    return this.http.get<any>(this.apiUrl, { params }).pipe(
      map(res => {
        if (res._embedded?.productoList) {
          return res._embedded.productoList.map((p: any) => this.mapProducto(p));
        }
        if (Array.isArray(res)) {
          return res.map(p => this.mapProducto(p));
        }
        return [];
      })
    );
  }

  /* Alias usado por otros componentes */
  getProductos(): Observable<Producto[]> {
    return this.listarProductos();
  }

  /* Buscar productos por nombre (autocompletado o filtro) */
  buscarProductos(nombre: string): Observable<Producto[]> {
    const params = new HttpParams().set('nombre', nombre);
    return this.http.get<any>(`${this.apiUrl}/buscar`, { params }).pipe(
      map(res => res._embedded?.productoList?.map((p: any) => this.mapProducto(p)) || [])
    );
  }

  /* Listar productos con bajo stock */
  listarBajoStock(): Observable<Producto[]> {
    return this.http.get<any>(`${this.apiUrl}/bajo-stock`).pipe(
      map(res => res._embedded?.productoList?.map((p: any) => this.mapProducto(p)) || [])
    );
  }

  /* Reiniciar todos los productos (vaciar tabla y resetear IDs) */
  resetProductos(): Observable<string> {
    return this.http.delete(`${this.apiUrl}/reset`, { responseType: 'text' });
  }

  // productoService.ts (agregar método)
  actualizarStock(id: number, nuevoStock: number) {
  return this.http.put<Producto>(`${this.apiUrl}/${id}?nuevoStock=${nuevoStock}`, {});
  }
  /* Listar productos con paginación */
listarProductosPagina(pagina: number = 0, limite: number = 20): Observable<Producto[]> {
  const params = new HttpParams()
    .set('pagina', pagina.toString())
    .set('limite', limite.toString());

  return this.http.get<any>(this.apiUrl, { params }).pipe(
    map(res => {
      // Si el backend usa HATEOAS
      if (res._embedded?.productoList) {
        return res._embedded.productoList.map((p: any) => this.mapProducto(p));
      }
      // Si devuelve un array directo
      if (Array.isArray(res)) {
        return res.map(p => this.mapProducto(p));
      }
      return [];
    })
  );
}


  /* Mapear respuesta backend → modelo Producto */
  private mapProducto(p: any): Producto {
    return {
      id: p.id,
      nombre: p.nombre,
      descripcion: p.descripcion,
      precioCompra: p.precioCompra ?? 0,
      precioVenta: p.precioVenta ?? 0,
      stock: p.stock ?? 0,
      stockMinimo: p.stockMinimo ?? 5,
      categoria: p.categoria ?? undefined,
      sede: p.sede ?? undefined,
      proveedor: p.proveedor ?? undefined
    };
  }
}
