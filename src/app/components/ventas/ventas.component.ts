import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { VentaService, VentaRequest } from '../../services/VentaService';
import { ClienteService, Cliente } from '../../services/clienteService';
import { ProductoService, Producto } from '../../services/productoService';
import { Observable, of } from 'rxjs';

// Angular Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ventas',
  standalone: true,  // 👈 Esto lo hace independiente
  imports: [
    CommonModule,
    ReactiveFormsModule,
    // Angular Material
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSlideToggleModule,
    MatSnackBarModule
  ],
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent implements OnInit {
  ventaForm!: FormGroup;
  clientes$: Observable<Cliente[]> = of([]);
  productos$: Observable<Producto[]> = of([]);
  modoNuevoCliente = false;

  constructor(
    private fb: FormBuilder,
    private ventaService: VentaService,
    private clienteService: ClienteService,
    private productoService: ProductoService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.cargarDatosIniciales();
  }

  private initForm(): void {
    this.ventaForm = this.fb.group({
      clienteId: [null],
      clienteNombre: [''],
      clienteEmail: [''],
      clienteTelefono: [''],
      usuarioId: [1, Validators.required],
      sedeId: [1],
      detalles: this.fb.array([])
    });
  }

  private cargarDatosIniciales(): void {
    this.clientes$ = this.clienteService.listarClientes();
    this.productos$ = this.productoService.listarProductos();
  }

  get detalles(): FormArray {
    return this.ventaForm.get('detalles') as FormArray;
  }

  agregarDetalle(): void {
    this.detalles.push(
      this.fb.group({
        productoId: [null, Validators.required],
        cantidad: [1, [Validators.required, Validators.min(1)]],
        precioUnitario: [0, [Validators.required, Validators.min(0.01)]]
      })
    );
  }

  eliminarDetalle(index: number): void {
    this.detalles.removeAt(index);
  }

  alternarModoCliente(): void {
    this.modoNuevoCliente = !this.modoNuevoCliente;
    if (this.modoNuevoCliente) {
      this.ventaForm.patchValue({ clienteId: null });
    } else {
      this.ventaForm.patchValue({
        clienteNombre: '',
        clienteEmail: '',
        clienteTelefono: ''
      });
    }
  }

  registrarVenta(): void {
    if (this.ventaForm.invalid) {
      this.snackBar.open('Completa todos los campos requeridos.', 'Cerrar', { duration: 3000 });
      return;
    }

    const venta: VentaRequest = this.ventaForm.value;

    if (!venta.clienteId && !venta.clienteNombre) {
      this.snackBar.open('Debe seleccionar o registrar un cliente.', 'Cerrar', { duration: 3000 });
      return;
    }

    if (this.detalles.length === 0) {
      this.snackBar.open('Agrega al menos un producto a la venta.', 'Cerrar', { duration: 3000 });
      return;
    }

    this.ventaService.crearVenta(venta).subscribe({
      next: () => {
        this.snackBar.open('Venta registrada correctamente ✅', 'Cerrar', { duration: 3000 });
        this.ventaForm.reset();
        this.detalles.clear();
        this.modoNuevoCliente = false;
        this.cargarDatosIniciales();
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('Error al registrar la venta ❌', 'Cerrar', { duration: 3000 });
      }
    });
  }
}
