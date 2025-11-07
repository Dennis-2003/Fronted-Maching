import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { VentasService, VentaResponse, Producto } from '../../services/VentaService';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

export interface VentaConDetalles extends VentaResponse {
  mostrarDetalles: boolean; // Para controlar el toggle de detalles
}

@Component({
  selector: 'app-historial-ventas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatSnackBarModule],
  providers: [DatePipe, DecimalPipe],
  templateUrl: './historial.component.html',
  styleUrls: ['./historial.component.css']
})
export class HistorialVentasComponent implements OnInit {
  ventas: VentaConDetalles[] = [];
  productos: Producto[] = [];  // Lista de productos para mapear nombre
  resumen = { totalVentas: 0, montoTotal: 0 };
  filtroForm!: FormGroup;
  cargando = false;
  mensajeError = '';

  constructor(
    private ventasService: VentasService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.filtroForm = this.fb.group({
      sedeId: [''],
      fechaInicio: [''],
      fechaFin: ['']
    });

    this.cargarProductos();
    this.cargarHistorial();
    this.cargarResumen();
  }

  /** 🔹 Cargar todos los productos */
  cargarProductos(): void {
    this.ventasService.getProductos().subscribe({
      next: data => this.productos = data,
      error: err => console.error('Error al cargar productos', err)
    });
  }

  /** 🔹 Cargar todas las ventas */
  cargarHistorial(): void {
    this.cargando = true;
    this.ventasService.listarVentas().subscribe({
      next: data => {
        this.ventas = data.map(v => ({ ...v, mostrarDetalles: false }));
        this.cargando = false;
      },
      error: err => {
        console.error(err);
        this.mensajeError = 'Error al cargar ventas';
        this.cargando = false;
        this.snackBar.open('❌ Error al cargar ventas', 'Cerrar', { duration: 3000 });
      }
    });
  }

  /** 🔹 Mostrar nombre del producto por productoId */
  getNombreProducto(productoId: number): string {
    const producto = this.productos.find(p => p.id === productoId);
    return producto ? producto.nombre : `Producto ${productoId}`;
  }

  /** 🔹 Toggle mostrar/ocultar detalles */
  toggleDetalles(venta: VentaConDetalles): void {
    venta.mostrarDetalles = !venta.mostrarDetalles;
  }

  /** 🔹 Aplicar filtros por sede o rango de fechas */
  filtrar(): void {
    const { sedeId, fechaInicio, fechaFin } = this.filtroForm.value;

    if (sedeId) {
      this.ventasService.listarVentasPorSede(Number(sedeId)).subscribe({
        next: data => {
          this.ventas = data.map(v => ({ ...v, mostrarDetalles: false }));
          this.cargarResumenFiltrado(this.ventas);
        },
        error: () => this.snackBar.open('❌ Error al filtrar por sede', 'Cerrar', { duration: 3000 })
      });
    } else if (fechaInicio && fechaFin) {
      this.ventasService.listarVentasPorFecha(fechaInicio, fechaFin).subscribe({
        next: data => {
          this.ventas = data.map(v => ({ ...v, mostrarDetalles: false }));
          this.cargarResumenFiltrado(this.ventas);
        },
        error: () => this.snackBar.open('❌ Error al filtrar por fechas', 'Cerrar', { duration: 3000 })
      });
    } else {
      this.cargarHistorial();
      this.cargarResumen();
    }
  }

  /** 🔹 Obtener resumen general de todas las ventas */
  cargarResumen(): void {
    this.ventasService.obtenerResumenVentas().subscribe({
      next: data => this.resumen = { totalVentas: data.totalVentas ?? 0, montoTotal: data.montoTotal ?? 0 },
      error: err => {
        console.error(err);
        this.resumen = { totalVentas: 0, montoTotal: 0 };
        this.snackBar.open('❌ Error al obtener resumen', 'Cerrar', { duration: 3000 });
      }
    });
  }

  /** 🔹 Calcular resumen basado en ventas filtradas */
  private cargarResumenFiltrado(ventasFiltradas: VentaConDetalles[]): void {
    const totalVentas = ventasFiltradas.length;
    const montoTotal = ventasFiltradas.reduce((sum, v) => sum + v.total, 0);
    this.resumen = { totalVentas, montoTotal };
  }
}
