import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService, LoginRequest } from '../../services/AuthService';
import { Router } from '@angular/router';
import Swal from 'sweetalert2'; // 👈 Importamos SweetAlert2

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';
  modo: 'ADMIN' | 'USER' = 'ADMIN';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  cambiarModo(m: 'ADMIN' | 'USER') {
    this.modo = m;
    this.errorMessage = '';
    this.loginForm.reset();
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    const credentials: LoginRequest = this.loginForm.value;

    this.authService.login(credentials).subscribe({
      next: (usuario) => {
        if (usuario.rol === this.modo) {
          // 🔹 Guardamos datos del usuario
          localStorage.setItem('usuario', JSON.stringify(usuario));
          localStorage.setItem('token', usuario.token);

          // 🔹 Mostramos mensaje bonito con SweetAlert2
          Swal.fire({
            icon: 'success',
            title: `¡Bienvenido ${usuario.nombre}!`,
            text: `Has iniciado sesión como ${usuario.rol}`,
            showConfirmButton: false,
            timer: 2000
          });

          // 🔹 Redirigimos al panel principal
          this.router.navigate(['/home']);
        } else {
          this.errorMessage = `Este login es solo para ${this.modo === 'ADMIN' ? 'Administradores' : 'Empleados'}`;
        }
      },
      error: () => this.errorMessage = 'Credenciales inválidas'
    });
  }
}
