import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PrediccionesService {

  private baseUrl = 'http://localhost:9090/api/predicciones';

  constructor(private http: HttpClient) {}

  getCompletas(dias: number = 30): Observable<any> {
    return this.http.get(`${this.baseUrl}/completas?dias=${dias}`);
  }

  getPorDias(dias: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${dias}`);
  }

  getProducto(productoId: number, dias: number = 7): Observable<any> {
    return this.http.get(`${this.baseUrl}/producto/${productoId}?dias=${dias}`);
  }

  getSede(sedeId: number, dias: number = 30): Observable<any> {
    return this.http.get(`${this.baseUrl}/sede/${sedeId}?dias=${dias}`);
  }

  getClasificacionAbcSede(sedeId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/clasificacion-abc/sede/${sedeId}`);
  }

  getClasificacionAbcGlobal(): Observable<any> {
    return this.http.get(`${this.baseUrl}/clasificacion-abc/global`);
  }

  getProductosCriticosSede(sedeId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/productos-criticos/sede/${sedeId}`);
  }

  getRecomendacionesSistemaExperto(): Observable<any> {
    return this.http.get(`${this.baseUrl}/sistema-experto/recomendaciones`);
  }

  getEstadisticasSistemaExperto(): Observable<any> {
    return this.http.get(`${this.baseUrl}/sistema-experto/estadisticas`);
  }

  testAlertasSistemaExperto(): Observable<any> {
    return this.http.get(`${this.baseUrl}/sistema-experto/test-alertas`);
  }

  health(): Observable<any> {
    return this.http.get(`${this.baseUrl}/health`);
  }

  debug(): Observable<any> {
    return this.http.get(`${this.baseUrl}/debug`);
  }

  test(): Observable<any> {
    return this.http.get(`${this.baseUrl}/test`);
  }

  limpiarCache(): Observable<any> {
    return this.http.get(`${this.baseUrl}/cache/limpiar`);
  }

  estadisticasCache(): Observable<any> {
    return this.http.get(`${this.baseUrl}/cache/estadisticas`);
  }

  configuracion(): Observable<any> {
    return this.http.get(`${this.baseUrl}/configuracion`);
  }

  rutas(): Observable<any> {
    return this.http.get(`${this.baseUrl}/rutas`);
  }

  proxyTest(endpoint: string, dias?: number): Observable<any> {
    const url = dias != null ? `${this.baseUrl}/proxy-test/${endpoint}?dias=${dias}` : `${this.baseUrl}/proxy-test/${endpoint}`;
    return this.http.get(url);
  }
}
