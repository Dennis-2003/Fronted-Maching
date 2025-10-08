// src/app/services/cliente.service.ts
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

  // Normaliza respuesta HATEOAS o estructura personalizada
  getClientes(): Observable<Cliente[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        // intentamos varios nombres que mostraste en el backend
        const lista = res._incorporado?.listadeclientes
                   ?? res._embedded?.clienteList
                   ?? res._embedded?.clienteList
                   ?? res._embedded?.clientes
                   ?? res._incorporado?.clienteList
                   ?? [];
        return (lista || []).map((c: any) => ({
          id: c.id,
          nombre: c.nombre ?? c.name ?? '',
          // backend a veces puso "correo electrónico" o "email"
          email: c['correo electrónico'] ?? c.email ?? c['correoElectronico'] ?? '',
          // backend a veces puso "teléfono" con tilde
          telefono: c['teléfono'] ?? c.telefono ?? c.phone ?? ''
        }));
      })
    );
  }

  getClientePorId(id: number) {
    return this.http.get<Cliente>(`${this.apiUrl}/${id}`);
  }

  agregarCliente(cliente: Cliente) {
    return this.http.post<Cliente>(this.apiUrl, cliente);
  }

  eliminarCliente(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
