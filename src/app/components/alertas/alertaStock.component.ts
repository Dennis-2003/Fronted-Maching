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
  criticas: AlertaStock[] = [];

  constructor(private alertaService: alertastockService) {}

  ngOnInit(): void {
    this.cargarAlertas();
    this.cargarCriticas();
  }

  cargarAlertas(): void {
    this.alertaService.getAlertas().subscribe(data => this.alertas = data);
  }

  cargarCriticas(): void {
    this.alertaService.getAlertasCriticas().subscribe(data => this.criticas = data);
  }
}
