import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
imports: [CommonModule, RouterModule, RouterOutlet],

  template: `
  <div class="dashboard-container">
    <aside class="sidebar">
      <h3>Menú</h3>
      <ul>
        <li><a routerLink="productos" routerLinkActive="active">Productos</a></li>
        <li><a routerLink="alertas" routerLinkActive="active">Alertas</a></li>
        <li><a routerLink="categorias" routerLinkActive="active">Categorías</a></li>
        <li><a routerLink="clientes" routerLinkActive="active">Clientes</a></li>
        <li><a routerLink="proveedores" routerLinkActive="active">Proveedores</a></li>
        <li><a routerLink="reportes" routerLinkActive="active">Reportes</a></li>
        <li><a routerLink="stock" routerLinkActive="active">Stock</a></li>
        <li><a routerLink="usuarios" routerLinkActive="active">Usuarios</a></li>
        <li><a routerLink="ventas" routerLinkActive="active">Ventas</a></li>
        <li><a routerLink="sede" routerLinkActive="active">sede</a></li>
        <li><a routerLink="prediccion" routerLinkActive="active">prediccion</a></li>

      </ul>
    </aside>

    <main class="content">
      <router-outlet></router-outlet>
    </main>
  </div>
  `,
  styles: [`
    .dashboard-container {
      display: flex;
      height: 100vh;
    }
    .sidebar {
      width: 220px;
      background: #2d3436;
      color: #fff;
      padding: 20px;
    }
    .sidebar ul {
      list-style: none;
      padding: 0;
    }
    .sidebar li {
      margin: 10px 0;
    }
    .sidebar a {
      color: #dfe6e9;
      text-decoration: none;
    }
    .sidebar a.active {
      font-weight: bold;
      color: #00cec9;
    }
    .content {
      flex: 1;
      padding: 20px;
    }
  `]
})
export class DashboardComponent {}
