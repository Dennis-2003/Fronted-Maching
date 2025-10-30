import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Categoria {
  id?: number;
  nombre: string;
  descripcion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  private apiUrl = 'http://localhost:9090/api/categorias';

  constructor(private http: HttpClient) {}

  /** 🔹 Listar todas las categorías */
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        console.log('📦 Respuesta backend:', res);
        // ✅ Detecta automáticamente la estructura que devuelva Spring HATEOAS
        return res._embedded?.categoriaList ?? res._embedded?.categorias ?? res ?? [];
      })
    );
  }

  /** 🔹 Crear una nueva categoría */
  crearCategoria(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(this.apiUrl, categoria, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  /** 🔹 Eliminar una categoría por ID */
  eliminarCategoria(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
