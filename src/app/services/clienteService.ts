import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Cliente {
  id?: number;
  nombre: string;
  email?: string;
  telefono?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private apiUrl = 'http://localhost:9090/api/clientes';

  constructor(private http: HttpClient) {}

  getClientes(): Observable<Cliente[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res._incorporado?.listadeclientes ?? []),
      map((clientes: any[]) =>
        clientes.map(c => ({
          id: c.id,
          nombre: c.nombre,
          email: c['correo electrónico'] ?? '',
          telefono: c['teléfono'] ?? ''
        }))
      )
    );
  }

  agregarCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, cliente);
  }

  eliminarCliente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
