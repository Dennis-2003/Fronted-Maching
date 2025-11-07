import { Component, OnInit } from '@angular/core';
import { Prediccion, PrediccionService } from '../../services/prediccion.service';
import { FormsModule } from '@angular/forms';  // Para [(ngModel)]
import { CommonModule } from '@angular/common'; // Para *ngIf y *ngFor
import { HttpClientModule } from '@angular/common/http'; // Para HttpClient

@Component({
  selector: 'app-prediccion',
  templateUrl: './prediccion.component.html',
  styleUrls: ['./prediccion.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class PrediccionComponent implements OnInit {

  predicciones: Prediccion[] = [];
  dias: number = 7;
  cargando: boolean = false;
  error: string = '';
  maxValor: number = 100; // Valor máximo para escalar barras

  constructor(private prediccionService: PrediccionService) { }

  ngOnInit(): void {
    this.cargarPredicciones();
  }

  cargarPredicciones(): void {
    this.cargando = true;
    this.error = '';
    this.predicciones = [];

    this.prediccionService.obtenerPredicciones(this.dias)
      .subscribe({
        next: (data) => {
          this.predicciones = data;

          // Calculamos el valor máximo de todas las barras para escalar
          this.maxValor = Math.max(
            ...this.predicciones.map(p => Math.max(p.ventasPasadas, p.proyeccionFutura))
          );

          this.cargando = false;
        },
        error: (err) => {
          this.error = 'Error al cargar las predicciones';
          console.error(err);
          this.cargando = false;
        }
      });
  }

  actualizarDias(): void {
    this.cargarPredicciones();
  }

}
