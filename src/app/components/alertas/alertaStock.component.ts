import { Component, OnInit } from '@angular/core';
import { CommonModule,NgIf, NgForOf  } from '@angular/common';
import { AlertaStock, alertastockService } from '../../services/alertastockService';

@Component({
  selector: 'app-alertas-stock',
  standalone: true,
  imports: [CommonModule, NgIf, NgForOf], // agrega NgIf y NgForOf aquí
  templateUrl: './alertaStock.component.html',
  styleUrls: ['./alertaStock.component.css']
})
export class AlertasStockComponent implements OnInit {
  alertas: AlertaStock[] = [];
  alertasCriticas: AlertaStock[] = [];
  cargando: boolean = false;
  constructor(private alertaService: alertastockService) {}

 ngOnInit(): void {
    this.cargarAlertas();
    this.cargarAlertasCriticas();
  }
  cargarAlertas(): void {
    this.cargando = true;
    this.alertaService.getAlertas().subscribe({
      next: (data) => {
        this.alertas = Array.isArray(data) ? data : [];
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar alertas', err);
        this.cargando = false;
      }
    });
  }
  cargarAlertasCriticas(): void {
    this.alertaService.getAlertasCriticas().subscribe({
      next: (data) => {
        this.alertasCriticas = Array.isArray(data) ? data : [];
      },
      error: (err) => console.error('Error al cargar alertas críticas', err)
    });
  }

}



