import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Reporte {
  producto: string;
  cantidad: number;
  precioCompra: number;
  precioVenta: number;
  ganancia: number;
  fecha: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReporteService {
  private apiUrl = 'http://127.0.0.1:5000/api/predicciones';

  constructor(private http: HttpClient) {}

  obtenerReporte(mes: number, anio: number): Observable<Reporte[]> {
    return this.http.get<Reporte[]>(`${this.apiUrl}?mes=${mes}&anio=${anio}`);
  }

  descargarExcel(mes: number, anio: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/excel?mes=${mes}&anio=${anio}`, {
      responseType: 'blob'
    });
  }
}
