import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';

// 🔹 Interfaz Usuario exportada
export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  password?: string;
  rol?: 'ADMIN' | 'USER';
  sede?: {
    id: number;
    nombre: string;
    direccion?: string;
    telefono?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = 'http://localhost:9090/api/usuarios';

  constructor(private http: HttpClient) { }

  // 🔹 Listar usuarios con _embedded del backend
  listarUsuarios(): Observable<Usuario[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response._embedded?.usuarioList || [])
    );
  }

  // 🔹 Crear un usuario
  crearUsuario(
    usuario: { nombre: string; email: string; password: string; rol: 'ADMIN' | 'USER' },
    rolHeader: string
  ): Observable<Usuario> {
    const headers = new HttpHeaders({ rol: rolHeader });
    return this.http.post<Usuario>(`${this.apiUrl}/crear`, usuario, { headers });
  }

  // 🔹 Eliminar un usuario por ID
  eliminarUsuario(id: number): Observable<void> {
    const usuarioLocal = JSON.parse(localStorage.getItem('usuario') || '{}');
    const rol = usuarioLocal?.rol || 'USER';
    const headers = new HttpHeaders({ rol });
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }
}
