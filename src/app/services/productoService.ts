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
  stockMinimo?: number;
  categoria?: string;
  sede?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:9090/api/productos';
  constructor(private http: HttpClient) {}

   getProductos(): Observable<Producto[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res._embedded ? res._embedded.productoList : [])
    );
  }
  crearProducto(producto: Producto): Observable<any> {
    return this.http.post(this.apiUrl, producto);
  }
   // Eliminar producto
  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  // Actualizar producto
  actualizarProducto(id: number, producto: Producto): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, producto);
  }
  
}
