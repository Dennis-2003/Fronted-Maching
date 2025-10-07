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

@Injectable({
  providedIn: 'root'
})
export class alertastockService {
  private apiUrl = 'http://localhost:9090/api/alertas-stock';

  constructor(private http: HttpClient) {}

  // Listar todas las alertas
  getAlertas(): Observable<AlertaStock[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res._incorporado ? res._incorporado.alertaStockDTOList : [])
    );
  }

  // Listar alertas críticas
  getAlertasCriticas(): Observable<AlertaStock[]> {
    return this.http.get<any>(`${this.apiUrl}/criticas`).pipe(
      map(res => res._incorporado ? res._incorporado.alertaStockDTOList : [])
    );
  }
}
