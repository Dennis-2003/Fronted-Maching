import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class PrediccionService {

  constructor(private api: ApiService) {}

  // PREDICCIONES
  getPrediccionesCompletas(dias: number = 30): Observable<any> {
    return this.api.get('/predicciones/completas', { dias });
  }

  getPrediccionesPorDias(dias: number): Observable<any> {
    return this.api.get(`/predicciones/${dias}`);
  }

  getPrediccionProducto(productoId: number, dias: number = 7): Observable<any> {
    return this.api.get(`/predicciones/producto/${productoId}`, { dias });
  }

  getPrediccionesSede(sedeId: number, dias: number = 30): Observable<any> {
    return this.api.get(`/predicciones/sede/${sedeId}`, { dias });
  }

  // CLASIFICACIÓN ABC
  getClasificacionABCGlobal(): Observable<any> {
    return this.api.get('/predicciones/clasificacion-abc/global');
  }

  getClasificacionABCSede(sedeId: number): Observable<any> {
    return this.api.get(`/predicciones/clasificacion-abc/sede/${sedeId}`);
  }

  // PRODUCTOS CRÍTICOS
  getProductosCriticos(sedeId: number): Observable<any> {
    return this.api.get(`/predicciones/productos-criticos/sede/${sedeId}`);
  }

  // SISTEMA EXPERTO
  getRecomendacionesSistemaExperto(): Observable<any> {
    return this.api.get('/predicciones/sistema-experto/recomendaciones');
  }

  getEstadisticasSistemaExperto(): Observable<any> {
    return this.api.get('/predicciones/sistema-experto/estadisticas');
  }

  testAlertasSistemaExperto(): Observable<any> {
    return this.api.get('/predicciones/sistema-experto/test-alertas');
  }

  // MONITOREO
  checkHealth(): Observable<any> {
    return this.api.get('/predicciones/health');
  }

  getDebugInfo(): Observable<any> {
    return this.api.get('/predicciones/debug');
  }

  testBackend(): Observable<any> {
    return this.api.get('/predicciones/test');
  }

  // CACHE
  limpiarCache(): Observable<any> {
    return this.api.get('/predicciones/cache/limpiar');
  }

  getCacheStats(): Observable<any> {
    return this.api.get('/predicciones/cache/estadisticas');
  }

  getConfiguracion(): Observable<any> {
    return this.api.get('/predicciones/configuracion');
  }

  listarRutas(): Observable<any> {
    return this.api.get('/predicciones/rutas');
  }

  pruebaProxy(endpoint: string, dias?: number): Observable<any> {
    const params = dias ? { dias } : undefined;
    return this.api.get(`/predicciones/proxy-test/${endpoint}`, params);
  }
}
