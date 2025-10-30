import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// 🔹 Interfaz que define la estructura de un proveedor
export interface Proveedor {
  id?: number;
  nombre: string;
  ruc: string;
  telefono: string;
  direccion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProveedorService {

  // 🔹 URL base del backend Spring Boot
  private apiUrl = 'http://localhost:9090/api/proveedores';

  constructor(private http: HttpClient) {}

  /**
   * 🔹 Listar todos los proveedores (GET)
   */
  getProveedores(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  /**
   * 🔹 Obtener un proveedor por ID (GET)
   */
  getProveedorById(id: number): Observable<Proveedor> {
    return this.http.get<Proveedor>(`${this.apiUrl}/${id}`);
  }

  /**
   * 🔹 Crear un nuevo proveedor (POST)
   */
  crearProveedor(proveedor: Proveedor): Observable<Proveedor> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    console.log('📤 Enviando proveedor al backend:', proveedor);
    return this.http.post<Proveedor>(this.apiUrl, proveedor, { headers });
  }

  /**
   * 🔹 Actualizar un proveedor existente (PUT)
   */
  actualizarProveedor(id: number, proveedor: Proveedor): Observable<Proveedor> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    return this.http.put<Proveedor>(`${this.apiUrl}/${id}`, proveedor, { headers });
  }

  /**
   * 🔹 Eliminar un proveedor por ID (DELETE)
   */
  eliminarProveedor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
