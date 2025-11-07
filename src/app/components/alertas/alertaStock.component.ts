import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { AlertastockService, AlertaStock } from '../../services/alertastockService';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-alertas-stock',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf],
  templateUrl: './alertaStock.component.html',
  styleUrls: ['./alertaStock.component.css']
})
export class AlertasStockComponent implements OnInit, OnDestroy {
  alertas: AlertaStock[] = [];
  alertasCriticas: AlertaStock[] = [];
  cargando = true;
  private refrescoSub?: Subscription;

  constructor(private alertaService: AlertastockService) {}

  ngOnInit(): void {
    this.cargarAlertas();
    this.cargarAlertasCriticas();

    // Refrescar cada 10 segundos
    this.refrescoSub = interval(10000).subscribe(() => {
      this.cargarAlertas();
      this.cargarAlertasCriticas();
    });
  }

  ngOnDestroy(): void {
    // Detener el intervalo al salir del componente
    this.refrescoSub?.unsubscribe();
  }

  cargarAlertas(): void {
    this.alertaService.getAlertas().subscribe({
      next: data => this.alertas = data,
      error: err => console.error('Error al cargar alertas', err)
    });
  }

  cargarAlertasCriticas(): void {
    this.alertaService.getAlertasCriticas().subscribe({
      next: data => {
        this.alertasCriticas = data;
        this.cargando = false;
      },
      error: err => {
        console.error('Error al cargar alertas críticas', err);
        this.cargando = false;
      }
    });
  }
}
