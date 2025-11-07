// stock.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProductoStock {
  id: number;
  nombre: string;
  stock: number;
}

@Injectable({ providedIn: 'root' })
export class StockService {
  private baseUrl = 'http://localhost:9090/api/productos'; // ajusta si es necesario

  constructor(private http: HttpClient) {}

  listarProductos(): Observable<ProductoStock[]> {
    return this.http.get<ProductoStock[]>(this.baseUrl);
  }

  actualizarStock(id: number, nuevoStock: number): Observable<ProductoStock> {
    return this.http.put<ProductoStock>(`${this.baseUrl}/${id}?nuevoStock=${nuevoStock}`, {});
  }
}
