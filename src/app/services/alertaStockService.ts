import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface AlertaStock {
  id: number;
  mensaje: string;
  nombreProducto: string;
  existencias: number;
  stockMinimo: number;
}

// Tipo intermedio que refleja el JSON del backend
interface AlertaStockDTOBackend {
  id: number;
  mensaje: string;
  nombreProducto: string;
  stock: number;
  stockMinimo: number;
}

@Injectable({
  providedIn: 'root'
})
export class AlertastockService {
  private apiUrl = 'http://localhost:9090/api/alertas-stock';

  constructor(private http: HttpClient) {}

  // Todas las alertas
 getAlertas(): Observable<AlertaStock[]> {
  return this.http.get<any>(this.apiUrl).pipe(
    map(res => (res._embedded?.alertaStockDTOList ?? []).map((a: any) => ({
      id: a.id,
      mensaje: a.mensaje,
      nombreProducto: a.nombreProducto,
      existencias: a.stock,
      stockMinimo: a.stockMinimo
    })))
  );
}

getAlertasCriticas(): Observable<AlertaStock[]> {
  return this.http.get<any>(`${this.apiUrl}/criticas`).pipe(
    map(res => (res._embedded?.alertaStockDTOList ?? []).map((a: any) => ({
      id: a.id,
      mensaje: a.mensaje,
      nombreProducto: a.nombreProducto,
      existencias: a.stock,
      stockMinimo: a.stockMinimo
    })))
  );
}
}