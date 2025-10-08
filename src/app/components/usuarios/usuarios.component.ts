import { Component, OnInit } from '@angular/core';
import { UsuarioService, Usuario } from '../../services/usuarioService';
import { CommonModule,NgIf } from '@angular/common';
@Component({
  selector: 'app-usuario',
  standalone: true,
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css'],
  imports: [CommonModule, NgIf]
})
export class UsuarioComponent implements OnInit {
  usuarios: Usuario[] = [];
  loading = false;
  errorMessage = '';

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.loadUsuarios();
  }

  loadUsuarios(): void {
    this.loading = true;
    this.usuarioService.getUsuarios().subscribe({
      next: (data) => { this.usuarios = data; this.loading = false; },
      error: (err) => { this.errorMessage = 'Error al cargar usuarios'; this.loading = false; }
    });
  }

  eliminarUsuario(id?: number): void {
    if (!id || !confirm('¿Seguro que quieres eliminar este usuario?')) return;
    this.usuarioService.eliminarUsuario(id).subscribe({
      next: () => this.usuarios = this.usuarios.filter(u => u.id !== id),
      error: () => alert('No se pudo eliminar')
    });
  }
}
