import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Sede {
  id: number;
  nombre: string;
  
}

export interface Producto {
  id: number;
  nombre: string;
  stock: number;
  stockMinimo: number;
  sede?: Sede; // <- Aquí se agrega la relación con Sede

}

export interface AlertaStock {
  id: number;
  producto: Producto;
  mensaje: string;   // <--- Agregado

}

@Injectable({
  providedIn: 'root'
})
export class alertastockService {
  private apiUrl = 'http://localhost:9090/api/alertas-stock';

  constructor(private http: HttpClient) {}

  // Listar todas las alertas
  getAlertas(): Observable<AlertaStock[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res._embedded ? res._embedded.alertaStockList : res)
    );
  }

  // Listar alertas críticas
  getAlertasCriticas(): Observable<AlertaStock[]> {
    return this.http.get<any>(`${this.apiUrl}/criticas`).pipe(
      map(res => res._embedded ? res._embedded.alertaStockList : res)
    );
  }
}
