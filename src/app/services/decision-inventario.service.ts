import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProductoDTO {
  id: number;
  nombre: string;
  stock: number;
  stockMinimo: number;
}

export interface DecisionInventarioDTO {
  id: number;
  productoId: number;
  productoNombre: string;
  stockActual: number;
  stockMinimo: number;
  demandaPromedio: number;
  variabilidadDemanda: number;
  diasVencimiento: number;
  costoAlmacenamiento: number;
  puntoReordenCalculado: number;
  cantidadPedidoOptima: number;
  nivelUrgencia: number;
  nivelRiesgo: number;
  alertaGenerada: string;
  recomendacion: string;
  ejecutada: boolean;
  tipoDecision: string;
  fechaDecision: string;
  fechaEjecucion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DecisionInventarioService {
  private apiUrl = 'http://localhost:9090/api/decisiones';

  constructor(private http: HttpClient) {}

  // Obtener todas las decisiones DTO
  getDecisionesDTO(): Observable<DecisionInventarioDTO[]> {
    return this.http.get<DecisionInventarioDTO[]>(`${this.apiUrl}/dto`);
  }

  // Generar decisión para un producto
  generarDecision(productoId: number): Observable<DecisionInventarioDTO> {
    return this.http.get<DecisionInventarioDTO>(`${this.apiUrl}/generar/${productoId}`);
  }

  // Generar decisiones para todos los productos
  generarDecisionesTodos(): Observable<DecisionInventarioDTO[]> {
    return this.http.get<DecisionInventarioDTO[]>(`${this.apiUrl}/generar-todos`);
  }
}
