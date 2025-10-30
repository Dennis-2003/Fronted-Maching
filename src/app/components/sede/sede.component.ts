import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { Sede, SedeService } from '../../services/sedeService';

@Component({
  selector: 'app-sede',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatTableModule
  ],
  templateUrl: './sede.component.html',
  styleUrls: ['./sede.component.css']
})
export class SedeComponent implements OnInit {
  sedeForm!: FormGroup;
  sedes: Sede[] = [];
  displayedColumns: string[] = ['id', 'nombre', 'direccion', 'telefono', 'acciones'];
  editMode = false;
  sedeEditId?: number;

  constructor(
    private fb: FormBuilder,
    private sedeService: SedeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.sedeForm = this.fb.group({
      nombre: ['', Validators.required],
      direccion: [''],
      telefono: ['']
    });
    this.cargarSedes();
  }

  /** 🔹 Cargar lista de sedes */
  cargarSedes(): void {
    this.sedeService.getSedes().subscribe({
      next: (data) => (this.sedes = data),
      error: () => this.snackBar.open('Error al cargar sedes ❌', 'Cerrar', { duration: 3000 })
    });
  }

  /** 🔹 Crear o actualizar sede */
  guardarSede(): void {
    if (this.sedeForm.invalid) {
      this.snackBar.open('Por favor completa el nombre de la sede.', 'Cerrar', { duration: 3000 });
      return;
    }

    const sedeData: Sede = this.sedeForm.value;

    if (this.editMode && this.sedeEditId) {
      // Actualizar sede existente
      this.sedeService.updateSede(this.sedeEditId, sedeData).subscribe({
        next: () => {
          this.snackBar.open('Sede actualizada ✅', 'Cerrar', { duration: 3000 });
          this.resetForm();
          this.cargarSedes();
        },
        error: () => this.snackBar.open('Error al actualizar sede ❌', 'Cerrar', { duration: 3000 })
      });
    } else {
      // Crear nueva sede
      this.sedeService.createSede(sedeData).subscribe({
        next: () => {
          this.snackBar.open('Sede creada ✅', 'Cerrar', { duration: 3000 });
          this.resetForm();
          this.cargarSedes();
        },
        error: () => this.snackBar.open('Error al crear sede ❌', 'Cerrar', { duration: 3000 })
      });
    }
  }

  /** 🔹 Editar sede (cargar datos al formulario) */
  editarSede(sede: Sede): void {
    this.editMode = true;
    this.sedeEditId = sede.id;
    this.sedeForm.patchValue(sede);
  }

  /** 🔹 Eliminar sede */
  eliminarSede(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta sede?')) {
      this.sedeService.deleteSede(id).subscribe({
        next: () => {
          this.snackBar.open('Sede eliminada ✅', 'Cerrar', { duration: 3000 });
          this.cargarSedes();
        },
        error: () => this.snackBar.open('Error al eliminar sede ❌', 'Cerrar', { duration: 3000 })
      });
    }
  }

  /** 🔹 Resetear formulario */
  resetForm(): void {
    this.sedeForm.reset();
    this.editMode = false;
    this.sedeEditId = undefined;
  }
}
