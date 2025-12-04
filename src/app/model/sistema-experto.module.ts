import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

// Importa los componentes standalone
import { SistemaExpertoComponent } from '../components/sistema-experto/sistema-experto.component';
import { RecomendacionesComponent } from '../components/sistema-experto/recomendaciones/recomendaciones.component';
import { AlertasComponent } from '../components/sistema-experto/alertas/alertas.component';
import { EstadisticasExpertoComponent } from '../components/sistema-experto/estadisticas-experto/estadisticas-experto.component';

const sistemaExpertoRoutes: Routes = [
  {
    path: '',
    component: SistemaExpertoComponent,
    children: [
      {
        path: '',
        redirectTo: 'recomendaciones',
        pathMatch: 'full'
      },
      {
        path: 'recomendaciones',
        component: RecomendacionesComponent,
        data: { title: 'Recomendaciones' }
      },
      {
        path: 'alertas',
        component: AlertasComponent,
        data: { title: 'Alertas Inteligentes' }
      },
      {
        path: 'estadisticas',
        component: EstadisticasExpertoComponent,
        data: { title: 'Estadísticas del Sistema' }
      }
    ]
  }
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(sistemaExpertoRoutes),

    // componentes standalone
    SistemaExpertoComponent,
    RecomendacionesComponent,
    AlertasComponent,
    EstadisticasExpertoComponent
  ]
})
export class SistemaExpertoModule { }
