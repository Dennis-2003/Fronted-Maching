import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Prediccion } from '../../services/prediccion.service';
import { PrediccionService } from '../../services/prediccion.service';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-prediccion',
  templateUrl: './prediccion.component.html',
  styleUrls: ['./prediccion.component.css'],
  imports: [CommonModule, FormsModule, NgIf, NgFor]
})
export class PrediccionComponent implements OnInit {
  predicciones: Prediccion[] = [];
  dias: number = 7;
  cargando: boolean = false;
  error: string = '';

  constructor(private prediccionService: PrediccionService) {}

  ngOnInit(): void {
    this.cargarPredicciones();
  }

  cargarPredicciones(): void {
    this.cargando = true;
    this.error = '';
    this.prediccionService.getPredicciones(this.dias).subscribe({
      next: (data) => {
        this.predicciones = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar las predicciones';
        console.error(err);
        this.cargando = false;
      }
    });
  }

  // Función para asignar color según nivel de confianza
  getColorConfianza(nivel: string): string {
    switch (nivel.toUpperCase()) {
      case 'ALTO': return 'bg-green-500 text-white';
      case 'MEDIO': return 'bg-yellow-400 text-black';
      case 'BAJO': return 'bg-red-500 text-white';
      default: return 'bg-gray-300 text-black';
    }
  }
}
