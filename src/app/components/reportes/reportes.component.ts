import { ReporteService } from './../../services/reporteService';
import { Component, OnInit } from '@angular/core';
import { Reporte } from './../../services/reporteService';
import { FormsModule } from '@angular/forms'; // Para ngModel
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-reporte',
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css'],
  imports: [FormsModule, CommonModule] // Importar FormsModule y CommonModule
})
export class ReporteComponent implements OnInit {

  reportes: Reporte[] = [];
  mes?: number;
  anio?: number;
  cargando = false;
  error?: string;

  constructor(private reporteService: ReporteService) { }

  ngOnInit(): void {
    const hoy = new Date();
    this.mes = hoy.getMonth() + 1;
    this.anio = hoy.getFullYear();
    this.obtenerReporte();
  }

  obtenerReporte(): void {
    this.cargando = true;
    this.error = undefined;
    this.reporteService.obtenerReporte(this.mes, this.anio)
      .subscribe({
        next: (data) => {
          this.reportes = data;
          this.cargando = false;
        },
        error: (err) => {
          console.error('Error al cargar reporte', err);
          this.error = 'No se pudo cargar el reporte.';
          this.cargando = false;
        }
      });
  }

  descargarExcel(): void {
    this.reporteService.descargarReporteExcel(this.mes, this.anio);
  }
}
