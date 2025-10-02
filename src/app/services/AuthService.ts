import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: 'ADMIN' | 'USER';
  sede?: any;
  token?: string; // viene desde el backend (por ahora TOKEN_DE_PRUEBA)
}

export interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:9090/api/auth'; // tu backend
  private usuarioSubject = new BehaviorSubject<Usuario | null>(this.getUsuarioFromStorage());
  public usuario$ = this.usuarioSubject.asObservable();

  constructor(private http: HttpClient) {}

  // login contra el backend
  login(credentials: LoginRequest): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiUrl}/login`, credentials).pipe(
      tap(usuario => {
        this.usuarioSubject.next(usuario);
        localStorage.setItem('usuario', JSON.stringify(usuario));
        if (usuario.token) {
          localStorage.setItem('token', usuario.token);
        }
      })
    );
  }

  // cerrar sesión
  logout(): void {
    this.usuarioSubject.next(null);
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
  }

  // saber si está autenticado
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // obtener el usuario actual
  getUsuario(): Usuario | null {
    return this.usuarioSubject.value;
  }

  // restaurar desde localStorage al recargar la página
  private getUsuarioFromStorage(): Usuario | null {
    const storedUser = localStorage.getItem('usuario');
    return storedUser ? JSON.parse(storedUser) : null;
  }
}
