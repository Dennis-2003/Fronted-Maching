import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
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
  private apiUrl = 'http://localhost:9090/api/stock-actual';

  constructor(private http: HttpClient) {}

  getStock(): Observable<StockActual[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        // HAL: _embedded.stockActualList puede variar según tu backend
        const list = res._embedded ? res._embedded.stockActualList || [] : [];
        return list.map((item: any) => item); // si necesitas puedes mapear más
      })
    );
  }

  getStockById(id: number): Observable<StockActual> {
    return this.http.get<StockActual>(`${this.apiUrl}/${id}`);
  }

  getStockByProducto(productoId: number): Observable<StockActual[]> {
    return this.http.get<any>(`${this.apiUrl}/producto/${productoId}`).pipe(
      map(res => res._embedded ? res._embedded.stockActualList || [] : [])
    );
  }

  getStockBySede(sedeId: number): Observable<StockActual[]> {
    return this.http.get<any>(`${this.apiUrl}/sede/${sedeId}`).pipe(
      map(res => res._embedded ? res._embedded.stockActualList || [] : [])
    );
  }

  saveStock(stock: StockActual): Observable<StockActual> {
    return this.http.post<StockActual>(this.apiUrl, stock);
  }

  deleteStock(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
