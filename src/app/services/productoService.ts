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
    // Crear un nuevo producto
  crearProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, producto);
  }
    // Eliminar un producto por id
  eliminarProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
   // Obtener producto por id (opcional)

  listarProductos(): Observable<Producto[]> {
  return this.http.get<any>(this.apiUrl).pipe(
    map(res => {
      if (res._incorporado && res._incorporado['lista de productos']) {
        return res._incorporado['lista de productos'].map((p: any) => ({
          id: p.id,
          nombre: p.nombre,
          descripcion: p.descripcion,
          precioCompra: p.precioCompra,
          precioVenta: p.precioVenta,
          stock: p.existencias,
          stockMinimo: p.stockMinimo,
          categoria: p.categoria,
          sede: p.sede
        }));
      }
      if (res._embedded && res._embedded.productoList) {
        return res._embedded.productoList;
      }
      return [];
    })
    
    
  );
  
}
}
