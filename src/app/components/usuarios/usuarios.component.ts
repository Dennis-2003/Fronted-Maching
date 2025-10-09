import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuarioService, Usuario } from '../../services/usuarioService';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  mostrarForm = false;
  usuarioForm: FormGroup;

  modulosDisponibles = ['PRODUCTOS', 'ALERTAS', 'CATEGORIAS', 'CLIENTES', 'PROVEEDORES', 'REPORTES', 'STOCK', 'USUARIOS'];

  constructor(private usuarioService: UsuarioService, private fb: FormBuilder) {
    this.usuarioForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      rol: ['USER', Validators.required],
      modulosPermitidos: [[]]  // Array para los módulos permitidos
    });
  }

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuarioService.listarUsuarios().subscribe(data => {
      this.usuarios = data;
    });
  }

  toggleForm(): void {
    this.mostrarForm = !this.mostrarForm;
  }

  crearUsuario(): void {
    if (this.usuarioForm.invalid) return;

    this.usuarioService.crearUsuario(this.usuarioForm.value).subscribe(() => {
      this.cargarUsuarios();
      this.usuarioForm.reset({ rol: 'USER', modulosPermitidos: [] });
      this.mostrarForm = false;
    });
  }

  eliminarUsuario(id: number): void {
    this.usuarioService.eliminarUsuario(id).subscribe(() => this.cargarUsuarios());
  }

  actualizarModulos(usuario: Usuario, modulos: string[]): void {
    if (this.usuarioService.actualizarModulos) {
      this.usuarioService.actualizarModulos(usuario.id, modulos).subscribe(() => {
        usuario.modulosPermitidos = modulos;
      });
    }
  }

  toggleModulo(usuario: Usuario, modulo: string): void {
    const modulos = usuario.modulosPermitidos || [];
    if (modulos.includes(modulo)) {
      this.actualizarModulos(usuario, modulos.filter(m => m !== modulo));
    } else {
      this.actualizarModulos(usuario, [...modulos, modulo]);
    }
  }

  onCheckboxChange(event: any) {
    const modulos = this.usuarioForm.get('modulosPermitidos')?.value || [];
    if (event.target.checked) {
      modulos.push(event.target.value);
    } else {
      const index = modulos.indexOf(event.target.value);
      if (index !== -1) modulos.splice(index, 1);
    }
    this.usuarioForm.get('modulosPermitidos')?.setValue(modulos);
  }
}
