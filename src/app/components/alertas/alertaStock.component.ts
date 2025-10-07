import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf ,NgFor } from '@angular/common';
import { AlertaStock, alertastockService } from '../../services/alertastockService';

@Component({
  selector: 'app-alertas-stock',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf],
  templateUrl: './alertaStock.component.html',
  styleUrls: ['./alertaStock.component.css']
})
export class AlertasStockComponent implements OnInit {
  alertas: AlertaStock[] = [];
  cargando: boolean = true;

  constructor(private alertaService: alertastockService) {}

  ngOnInit(): void {
    this.cargarAlertas();
  }

  cargarAlertas(): void {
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

  // Verifica si la alerta es crítica
  esCritica(alerta: AlertaStock): boolean {
    return alerta.existencias <= alerta.stockMinimo;
  }

  // Filtra alertas críticas
  get alertasCriticas(): AlertaStock[] {
    return this.alertas.filter(a => this.esCritica(a));
  }
}
