import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertaStockService, AlertaStock } from '../../services/alertastockService';

@Component({
  selector: 'app-alertas-stock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alertaStock.component.html',
  styleUrls: ['./alertaStock.component.css']
})
export class AlertasStockComponent implements OnInit {
  alertas: AlertaStock[] = [];
  cargando: boolean = true;

  constructor(private alertaService: AlertaStockService) {}

  ngOnInit(): void {
    this.alertaService.getAlertas().subscribe({
      next: (data) => {
        console.log('Alertas recibidas:', data); // 🔹 Debug
        this.alertas = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar alertas', err);
        this.cargando = false;
      }
    });
  }
}
