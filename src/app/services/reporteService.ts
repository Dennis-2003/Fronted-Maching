import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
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

  private baseUrl = 'http://localhost:9090/api/reportes';

  constructor(private http: HttpClient) { }

  // Obtener reporte en JSON
  obtenerReporte(mes?: number, anio?: number): Observable<Reporte[]> {
    let params = new HttpParams();
    if (mes) params = params.set('mes', mes.toString());
    if (anio) params = params.set('anio', anio.toString());
    return this.http.get<Reporte[]>(this.baseUrl, { params });
  }

  // Descargar reporte Excel
  descargarReporteExcel(mes?: number, anio?: number): void {
    let params = new HttpParams();
    if (mes) params = params.set('mes', mes.toString());
    if (anio) params = params.set('anio', anio.toString());

    this.http.get(this.baseUrl + '/excel', { params, responseType: 'blob' })
      .subscribe(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `reporte_ganancias_${mes ?? ''}_${anio ?? ''}.xlsx`;
        a.click();
        window.URL.revokeObjectURL(url);
      }, err => {
        console.error('Error al descargar el Excel', err);
      });
  }
}
