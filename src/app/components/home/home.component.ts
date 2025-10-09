import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService, Usuario } from '../../services/AuthService'; 
import { RouterModule } from '@angular/router'; // 👈 IMPORTANTE
// Ajusta la ruta si es diferente

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  usuario$: Observable<Usuario | null>;

  constructor(private authService: AuthService, private router: Router) {
    // Nos suscribimos al BehaviorSubject del servicio de autenticación
    this.usuario$ = this.authService.usuario$;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
