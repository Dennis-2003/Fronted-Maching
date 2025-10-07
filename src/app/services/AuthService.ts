import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: 'ADMIN' | 'USER';
  sede?: any;
  token: string; // JWT real desde el backend
}

export interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:9090/api/auth';
  private usuarioSubject = new BehaviorSubject<Usuario | null>(this.getUsuarioFromStorage());
  public usuario$ = this.usuarioSubject.asObservable();

  constructor(private http: HttpClient) {}

  /** LOGIN: retorna Observable del usuario y guarda token en localStorage */
  login(credentials: LoginRequest): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiUrl}/login`, credentials).pipe(
      tap(usuario => {
        this.usuarioSubject.next(usuario);
        localStorage.setItem('usuario', JSON.stringify(usuario));
        localStorage.setItem('token', usuario.token);
      }),
      catchError(this.handleError)
    );
  }

  /** LOGOUT: limpia usuario y token del storage */
  logout(): void {
    this.usuarioSubject.next(null);
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
  }

  /** Verifica si hay token en localStorage */
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  /** Retorna el usuario actual */
  getUsuario(): Usuario | null {
    return this.usuarioSubject.value;
  }

  /** Retorna true si el usuario tiene rol ADMIN */
  isAdmin(): boolean {
    const usuario = this.getUsuario();
    return usuario?.rol === 'ADMIN';
  }

  /** Inicializa el usuario desde localStorage */
  private getUsuarioFromStorage(): Usuario | null {
    const storedUser = localStorage.getItem('usuario');
    return storedUser ? JSON.parse(storedUser) : null;
  }

  /** Manejo centralizado de errores HTTP */
  private handleError(error: HttpErrorResponse) {
    let msg = 'Ocurrió un error desconocido';
    if (error.error instanceof ErrorEvent) {
      // Error del cliente
      msg = `Error: ${error.error.message}`;
    } else if (error.status === 401) {
      msg = 'Credenciales inválidas';
    } else if (error.status === 0) {
      msg = 'No se pudo conectar con el servidor';
    } else {
      msg = `Error ${error.status}: ${error.message}`;
    }
    return throwError(() => new Error(msg));
  }
}
