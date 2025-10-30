import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';

import { Prediccion, PrediccionService } from '../../services/prediccionService';
import { Producto, ProductoService } from '../../services/productoService';
import { Sede, SedeService } from '../../services/sedeService';

@Component({
  selector: 'app-prediccion',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatIconModule
  ],
  templateUrl: './prediccion.component.html',
  styleUrls: ['./prediccion.component.css']
})
export class PrediccionComponent implements OnInit {
  prediccionForm!: FormGroup;
  predicciones: Prediccion[] = [];
  productos: Producto[] = [];
  sedes: Sede[] = [];

  displayedColumns: string[] = ['id', 'producto', 'sede', 'fechaPrediccion', 'cantidadPredicha', 'acciones'];

  editMode = false;
  prediccionEditId?: number;

  constructor(
    private fb: FormBuilder,
    private prediccionService: PrediccionService,
    private productoService: ProductoService,
    private sedeService: SedeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.prediccionForm = this.fb.group({
      producto: ['', Validators.required],
      sede: ['', Validators.required],
      fechaPrediccion: ['', Validators.required],
      cantidadPredicha: ['', [Validators.required, Validators.min(1)]]
    });

    this.cargarPredicciones();
    this.cargarProductos();
    this.cargarSedes();
  }

  cargarPredicciones(): void {
    this.prediccionService.getPredicciones().subscribe({
      next: (data) => (this.predicciones = data),
      error: () => this.snackBar.open('Error al cargar predicciones ❌', 'Cerrar', { duration: 3000 })
    });
  }

  cargarProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (data) => (this.productos = data),
      error: () => this.snackBar.open('Error al cargar productos ❌', 'Cerrar', { duration: 3000 })
    });
  }

  cargarSedes(): void {
    this.sedeService.getSedes().subscribe({
      next: (data) => (this.sedes = data),
      error: () => this.snackBar.open('Error al cargar sedes ❌', 'Cerrar', { duration: 3000 })
    });
  }

  guardarPrediccion(): void {
    if (this.prediccionForm.invalid) {
      this.snackBar.open('Por favor completa todos los campos obligatorios', 'Cerrar', { duration: 3000 });
      return;
    }

    const prediccionData: Prediccion = {
      ...this.prediccionForm.value,
      producto: this.productos.find(p => p.id === this.prediccionForm.value.producto)!,
      sede: this.sedes.find(s => s.id === this.prediccionForm.value.sede)!
    };

    if (this.editMode && this.prediccionEditId) {
      this.prediccionService.updatePrediccion(this.prediccionEditId, prediccionData).subscribe({
        next: () => {
          this.snackBar.open('Predicción actualizada ✅', 'Cerrar', { duration: 3000 });
          this.resetForm();
          this.cargarPredicciones();
        },
        error: () => this.snackBar.open('Error al actualizar predicción ❌', 'Cerrar', { duration: 3000 })
      });
    } else {
      this.prediccionService.createPrediccion(prediccionData).subscribe({
        next: () => {
          this.snackBar.open('Predicción creada ✅', 'Cerrar', { duration: 3000 });
          this.resetForm();
          this.cargarPredicciones();
        },
        error: () => this.snackBar.open('Error al crear predicción ❌', 'Cerrar', { duration: 3000 })
      });
    }
  }

  editarPrediccion(prediccion: Prediccion): void {
    this.editMode = true;
    this.prediccionEditId = prediccion.id;
    this.prediccionForm.patchValue({
      producto: prediccion.producto.id,
      sede: prediccion.sede.id,
      fechaPrediccion: prediccion.fechaPrediccion,
      cantidadPredicha: prediccion.cantidadPredicha
    });
  }

  eliminarPrediccion(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta predicción?')) {
      this.prediccionService.deletePrediccion(id).subscribe({
        next: () => {
          this.snackBar.open('Predicción eliminada ✅', 'Cerrar', { duration: 3000 });
          this.cargarPredicciones();
        },
        error: () => this.snackBar.open('Error al eliminar predicción ❌', 'Cerrar', { duration: 3000 })
      });
    }
  }

  resetForm(): void {
    this.prediccionForm.reset();
    this.editMode = false;
    this.prediccionEditId = undefined;
  }
}
