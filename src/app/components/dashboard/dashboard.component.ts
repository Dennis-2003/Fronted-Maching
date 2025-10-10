import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, Usuario } from '../../services/AuthService';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  usuario$: Observable<Usuario | null>;

  menuItems: any[] = [];

  constructor(private authService: AuthService, private router: Router) {
    this.usuario$ = this.authService.usuario$;
  }

  ngOnInit() {
    const usuario = this.authService.getUsuario();

    if (usuario?.rol === 'ADMIN') {
      this.menuItems = [
        { name: 'Productos', route: '/productos' },
        { name: 'Clientes', route: '/clientes' },
        { name: 'Categorías', route: '/categorias' },
        { name: 'Proveedores', route: '/proveedores' },
        { name: 'Alertas', route: '/alertas' },
        { name: 'Stock', route: '/stock' },
        { name: 'Usuarios', route: '/usuarios' },
        { name: 'Reportes', route: '/reportes' },
      ];
    } else {
      // Usuario normal (solo algunas opciones)
      this.menuItems = [
        { name: 'Productos', route: '/productos' },
        { name: 'Clientes', route: '/clientes' },
        { name: 'Stock', route: '/stock' },
      ];
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
