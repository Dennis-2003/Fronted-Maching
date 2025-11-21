import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrediccionService } from '../../services/prediccion.service';

@Component({
  selector: 'app-prediccion',
  templateUrl: './prediccion.component.html',
  styleUrls: ['./prediccion.component.css'],
  imports: [CommonModule, FormsModule, NgIf, NgFor]
})
export class PrediccionComponent implements OnInit {

  fecha_prediccion: string = '';
  sedes: any[] = [];

  dias: number = 7;
  productoId: number = 1;

  cargando: boolean = false;
  error: string = '';

  constructor(private prediccionService: PrediccionService) {}

  ngOnInit(): void {}

  cargarPredicciones(): void {
    this.cargando = true;
    this.error = '';

    this.prediccionService.getPredicciones(this.dias, this.productoId).subscribe({
      next: (data) => {
        console.log("Datos recibidos:", data);

        // ✔ Ajustamos según la estructura REAL del backend
        this.fecha_prediccion = data.fecha_prediccion;
        this.sedes = data.sedes;

        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.error = '❌ Error al cargar las predicciones';
        this.cargando = false;
      }
    });
  }

  getColorConfianza(nivel: string): string {
    if (!nivel) return 'bg-gray-300 text-black';

    switch (nivel.toUpperCase()) {
      case 'ALTO': return 'bg-green-600 text-white';
      case 'MEDIO': return 'bg-yellow-400 text-black';
      case 'BAJO': return 'bg-red-500 text-white';
      default: return 'bg-gray-300 text-black';
    }
  }
}
