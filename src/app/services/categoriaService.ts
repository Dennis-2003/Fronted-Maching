import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string;
}

interface CategoriaBackend {
  _embedded?: {
    categoriaList: Categoria[];
  };
}

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  private apiUrl = 'http://localhost:9090/api/categorias';

  constructor(private http: HttpClient) {}

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<CategoriaBackend>(this.apiUrl).pipe(
      map(res => res._embedded?.categoriaList ?? [])
    );
  }
}
