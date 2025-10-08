import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ReporteService, Reporte } from '../../services/reporteService';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; // 👈 Importa esto
import { CommonModule, CurrencyPipe } from '@angular/common'; // 👈 importa CurrencyPipe


@Component({
  selector: 'app-reporte',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, CurrencyPipe], // 👈 agrégalo aquí
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css']
})
export class ReporteComponent implements OnInit {
  form!: FormGroup;
  reportes: Reporte[] = [];

  constructor(
    private fb: FormBuilder,
    private reporteService: ReporteService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      mes: [new Date().getMonth() + 1],
      anio: [new Date().getFullYear()]
    });
  }

  generarReporte() {
    const { mes, anio } = this.form.value;
    this.reporteService.obtenerReporte(mes, anio).subscribe(data => {
      this.reportes = data;
    });
  }

  descargarExcel() {
    const { mes, anio } = this.form.value;
    this.reporteService.descargarExcel(mes, anio).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `reporte_ganancias_${mes}_${anio}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }
}
