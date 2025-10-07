import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertaStockService, AlertaStock } from '../../services/alertastockService';

@Component({
  selector: 'app-alertas-stockStock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alertaStock.component.html',
  styleUrls: ['./alertaStock.component.css']
})
export class AlertasStockComponent implements OnInit {
  alertas: AlertaStock[] = [];
  criticas: AlertaStock[] = [];

  constructor(private alertaService: AlertaStockService) {}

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
