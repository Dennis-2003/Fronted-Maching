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

  // 🔹 Listar todos los clientes
  listarClientes(): Observable<Cliente[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res._embedded?.clientes || res._embedded?.clienteList || [])
    );
  }

  // 🔹 Obtener un cliente por su ID
  getClientePorId(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Crear un nuevo cliente
  crearCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, cliente);
  }

  // 🔹 Eliminar cliente por ID
  eliminarCliente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // 🔹 Buscar clientes por nombre (para autocompletar en VentasComponent)
  buscarClientes(nombre: string): Observable<Cliente[]> {
    return this.http.get<any>(`${this.apiUrl}/search?nombre=${nombre}`).pipe(
      map(res => res._embedded?.clientes || res._embedded?.clienteList || [])
    );
  }
}
