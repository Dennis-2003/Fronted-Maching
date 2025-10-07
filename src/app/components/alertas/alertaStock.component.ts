import { Component, OnInit } from '@angular/core';
import { CommonModule,NgFor, NgIf  } from '@angular/common';
import { AlertastockService, AlertaStock } from '../../services/alertastockService';

@Component({
  selector: 'app-alertas-stock',
  standalone: true,
  imports: [CommonModule,NgFor, NgIf ],
  templateUrl: './alertaStock.component.html',
  styleUrls: ['./alertaStock.component.css']
})
export class AlertasStockComponent implements OnInit {
  alertas: AlertaStock[] = [];
  alertasCriticas: AlertaStock[] = [];
  cargando = true;

  constructor(private alertaService: AlertastockService) {}

  ngOnInit(): void {
    this.cargarAlertas();
    this.cargarAlertasCriticas();
  }

  cargarAlertas(): void {
    this.alertaService.getAlertas().subscribe({
      next: data => {
        console.log('Alertas recibidas:', data);
        this.alertas = data;
      },
      error: err => console.error('Error al cargar alertas', err)
    });
  }

  cargarAlertasCriticas(): void {
    this.alertaService.getAlertasCriticas().subscribe({
      next: data => {
        console.log('Alertas críticas recibidas:', data);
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
