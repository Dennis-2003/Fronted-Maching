import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private apiUrl = 'http://localhost:9090/api/usuarios';

  constructor(private http: HttpClient) { }

  listarUsuarios(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response._embedded?.usuarioList || [])
    );
  }

  crearUsuario(usuario: { nombre: string; email: string; password: string; rol: 'ADMIN' | 'USER' }, rolHeader: string): Observable<any> {
    const headers = new HttpHeaders({ rol: rolHeader });
    return this.http.post<any>(`${this.apiUrl}/crear`, usuario, { headers });
  }


  eliminarUsuario(id: number): Observable<void> {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    const rol = usuario?.rol || 'USER';

    const headers = new HttpHeaders({ rol });

    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }
}

