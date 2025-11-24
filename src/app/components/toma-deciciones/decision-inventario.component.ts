import { Component, OnInit } from '@angular/core';
import { DecisionInventarioService, DecisionInventarioDTO } from '../../services/decision-inventario.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-decision-inventario',
  templateUrl: './decision-inventario.component.html',
  styleUrls: ['./decision-inventario.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class DecisionInventarioComponent implements OnInit {
  decisiones: DecisionInventarioDTO[] = [];
  loading = false;
  estadisticas = {
    criticos: 0,
    alertas: 0,
    optimos: 0,
    total: 0
  };

  constructor(
    private decisionService: DecisionInventarioService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.cargarDecisiones();
  }

  cargarDecisiones(): void {
    this.loading = true;
    this.decisionService.getDecisionesDTO().subscribe({
      next: (data) => {
        this.decisiones = data;
        this.calcularEstadisticas();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error cargando decisiones:', err);
        this.loading = false;
        this.snackBar.open('Error cargando decisiones', 'Cerrar', { duration: 3000 });
      }
    });
  }

  calcularEstadisticas(): void {
    this.estadisticas = {
      criticos: this.decisiones.filter(d => d.nivelUrgencia > 0.7).length,
      alertas: this.decisiones.filter(d =>
        d.alertaGenerada !== 'SITUACIÓN NORMAL' &&
        !d.alertaGenerada.includes('NORMAL')
      ).length,
      optimos: this.decisiones.filter(d => d.nivelUrgencia < 0.3).length,
      total: this.decisiones.length
    };
  }

  generarDecision(productoId: number): void {
    this.decisionService.generarDecision(productoId).subscribe({
      next: (nuevaDecision) => {
        this.snackBar.open('Decisión generada correctamente', 'Cerrar', { duration: 3000 });
        this.cargarDecisiones(); // Recargar la lista
      },
      error: (err) => {
        console.error('Error generando decisión:', err);
        this.snackBar.open('Error generando decisión', 'Cerrar', { duration: 3000 });
      }
    });
  }

  generarTodasDecisiones(): void {
    this.loading = true;
    this.decisionService.generarDecisionesTodos().subscribe({
      next: (data) => {
        this.snackBar.open(`Decisiones generadas para ${data.length} productos`, 'Cerrar', { duration: 3000 });
        this.cargarDecisiones();
      },
      error: (err) => {
        console.error('Error generando decisiones:', err);
        this.loading = false;
        this.snackBar.open('Error generando decisiones', 'Cerrar', { duration: 3000 });
      }
    });
  }

  // Función helper para determinar color de alerta
  getColorAlerta(alerta: string): string {
    if (alerta.includes('CRÍTICO') || alerta.includes('URGENTE')) return 'red';
    if (alerta.includes('BAJO')) return 'orange';
    if (alerta.includes('VENCER')) return 'volcano';
    if (alerta.includes('ALTA DEMANDA')) return 'purple';
    return 'green';
  }

  // Función helper para determinar ícono de alerta
  getIconoAlerta(alerta: string): string {
    if (alerta.includes('CRÍTICO')) return '🚨';
    if (alerta.includes('BAJO')) return '⚠️';
    if (alerta.includes('VENCER')) return '📅';
    if (alerta.includes('ALTA DEMANDA')) return '📈';
    return '✅';
  }
}
