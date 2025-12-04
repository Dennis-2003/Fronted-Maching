// sistema-experto.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sistema-experto',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Contenedor SIMPLIFICADO (sin header duplicado) -->
    <div class="sistema-experto-container">
      <!-- Debug opcional (puedes quitarlo) -->
      <div *ngIf="showDebug" style="background: #e3f2fd; padding: 8px; margin-bottom: 10px; border-radius: 5px; border-left: 4px solid #2196f3;">
        <p style="color: #1565c0; font-size: 12px; font-weight: bold; margin: 0;">
          Sistema Experto - Cargado dentro del dashboard
        </p>
      </div>

      <!-- Navegación interna MÁS COMPACTA -->
      <div class="sub-nav">
        <nav>
          <a
            routerLink="recomendaciones"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{exact: true}"
            class="nav-item"
          >
            <i class="fas fa-lightbulb"></i>
            <span>Recomendaciones</span>
          </a>
          <a
            routerLink="alertas"
            routerLinkActive="active"
            class="nav-item"
          >
            <i class="fas fa-bell"></i>
            <span>Alertas Inteligentes</span>
          </a>
          <a
            routerLink="estadisticas"
            routerLinkActive="active"
            class="nav-item"
          >
            <i class="fas fa-chart-pie"></i>
            <span>Estadísticas</span>
          </a>
        </nav>
      </div>

      <!-- Área de contenido -->
      <div class="content-area">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .sistema-experto-container {
      padding: 0;
    }

    .sub-nav {
      background: white;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      margin-bottom: 20px;
      border: 1px solid #e5e7eb;
    }

    .sub-nav nav {
      display: flex;
      padding: 0;
    }

    .nav-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 15px;
      text-decoration: none;
      color: #666;
      border-bottom: 3px solid transparent;
      transition: all 0.2s ease;
      gap: 6px;
    }

    .nav-item:hover {
      background: #f9fafb;
      color: #374151;
    }

    .nav-item.active {
      color: #667eea;
      border-bottom-color: #667eea;
      background: #f8f9fa;
      font-weight: 500;
    }

    .nav-item i {
      font-size: 18px;
      margin-bottom: 4px;
    }

    .nav-item span {
      font-weight: 500;
      font-size: 13px;
    }

    .content-area {
      background: white;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      min-height: 400px;
      border: 1px solid #e5e7eb;
    }

    @media (max-width: 768px) {
      .sub-nav nav {
        flex-direction: column;
      }

      .nav-item {
        flex-direction: row;
        justify-content: flex-start;
        padding: 12px 15px;
        gap: 10px;
      }

      .nav-item i {
        margin-bottom: 0;
        font-size: 16px;
      }

      .nav-item span {
        font-size: 13px;
      }
    }
  `]
})
export class SistemaExpertoComponent implements OnInit {
  showDebug = false; // Cambia a true si quieres ver el debug

  constructor() {
    console.log('SistemaExpertoComponent - Cargado dentro del dashboard');
  }

  ngOnInit() {
    console.log('SistemaExpertoComponent - Componente inicializado');
  }
}
