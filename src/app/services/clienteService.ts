import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Cliente {
  id?: number;
  nombre: string;
  email: string;
  telefono: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private apiUrl = 'http://localhost:9090/api/clientes';

  constructor(private http: HttpClient) {}

  /** 🔹 Listar todos los clientes */
  listarClientes(): Observable<Cliente[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map((res) => {
        if (Array.isArray(res)) return res; // Caso 1: respuesta simple
        if (res._embedded && res._embedded.clienteList) {
          // Caso 2: respuesta HATEOAS
          return res._embedded.clienteList.map((c: any) => ({
            id: c.id,
            nombre: c.nombre,
            email: c.email,
            telefono: c.telefono
          }));
        }
        return [];
      })
    );
  }

  /** 🔹 Obtener cliente por su ID */
  getClientePorId(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/${id}`);
  }

  /** 🔹 Guardar cliente (crear o actualizar) */
  guardarCliente(cliente: Cliente): Observable<Cliente> {
    if (cliente.id) {
      // Si tiene ID, actualiza
      return this.http.put<Cliente>(`${this.apiUrl}/${cliente.id}`, cliente);
    } else {
      // Si no tiene ID, crea uno nuevo
      return this.http.post<Cliente>(this.apiUrl, cliente);
    }
  }

  /** 🔹 Eliminar cliente por ID */
  eliminarCliente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /** 🔹 Buscar clientes por nombre (para autocompletar o filtro) */
  buscarClientes(nombre: string): Observable<Cliente[]> {
    return this.http.get<any>(`${this.apiUrl}/search?nombre=${nombre}`).pipe(
      map((res) => {
        if (res._embedded && res._embedded.clienteList) {
          return res._embedded.clienteList.map((c: any) => ({
            id: c.id,
            nombre: c.nombre,
            email: c.email,
            telefono: c.telefono
          }));
        }
        return [];
      })
    );
  }
}
