import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuarioService } from '../../services/usuarioService';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FilterPipe } from '../../pipes/filter.pipe'; // 👈 Importa tu pipe aquí

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css'],
  imports: [ReactiveFormsModule, CommonModule, FilterPipe] // 👈 agrégalo aquí también
})
export class UsuariosComponent implements OnInit {
  usuarioForm!: FormGroup;
  usuarios: any[] = [];
  rolHeader = 'ADMIN'; // rol simulado

  constructor(private fb: FormBuilder, private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.usuarioForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      rol: ['USER', Validators.required]
    });

    this.listarUsuarios();
  }

  listarUsuarios() {
    this.usuarioService.listarUsuarios().subscribe(
      usuarios => this.usuarios = usuarios,
      error => console.error(error)
    );
  }

  crearUsuario() {
    if (this.usuarioForm.invalid) return;

    const nuevoUsuario = {
      nombre: this.usuarioForm.value.nombre,
      email: this.usuarioForm.value.email,
      password: this.usuarioForm.value.password,
      rol: this.usuarioForm.value.rol
    };

    this.usuarioService.crearUsuario(nuevoUsuario, this.rolHeader).subscribe({
      next: usuario => {
        this.usuarios.push(usuario);
        this.usuarioForm.reset({ rol: 'USER' });
      },
      error: err => console.error(err)
    });
  }

  eliminarUsuario(id: number) {
    this.usuarioService.eliminarUsuario(id).subscribe({
      next: () => this.usuarios = this.usuarios.filter(u => u.id !== id),
      error: err => console.error(err)
    });
  }

  // 👇 Alternativa sin pipe (opcional)
  get adminCount(): number {
    return this.usuarios.filter(u => u.rol === 'ADMIN').length;
  }
}
