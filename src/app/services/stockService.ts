import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from './productoService';
import { Sede } from './sedeService';

export interface StockActual {
  id?: number;
  producto: Producto;
  sede: Sede;
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private apiUrl = 'http://localhost:9090/api/stock';

  constructor(private http: HttpClient) {}

  getStock(): Observable<StockActual[]> {
    return this.http.get<StockActual[]>(this.apiUrl);
  }

  getStockById(id: number): Observable<StockActual> {
    return this.http.get<StockActual>(`${this.apiUrl}/${id}`);
  }

  getStockByProducto(productoId: number): Observable<StockActual[]> {
    return this.http.get<StockActual[]>(`${this.apiUrl}/producto/${productoId}`);
  }

  getStockBySede(sedeId: number): Observable<StockActual[]> {
    return this.http.get<StockActual[]>(`${this.apiUrl}/sede/${sedeId}`);
  }

  saveStock(stock: StockActual): Observable<StockActual> {
    return this.http.post<StockActual>(this.apiUrl, stock);
  }

  deleteStock(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
