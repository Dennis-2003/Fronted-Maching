import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { VentasService, DetalleVentaDTO, VentaConDetalles as VentaConDetallesDTO, Producto } from '../../services/VentaService';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { saveAs } from 'file-saver';
import { forkJoin } from 'rxjs';

export interface VentaConDetalles extends VentaConDetallesDTO {
  mostrarDetalles?: boolean;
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
  productos: Producto[] = [];
  resumen = { totalVentas: 0, montoTotal: 0 };
  filtroForm!: FormGroup;
  cargando = false;
  mensajeError = '';

  paginaActual = 0;
  tamanoPagina = 10;
  totalRegistros = 0;

  constructor(
    private ventasService: VentasService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private datePipe: DatePipe,
    private decimalPipe: DecimalPipe
  ) {}

  ngOnInit(): void {
    this.filtroForm = this.fb.group({
      sedeId: [''],
      fechaInicio: [''],
      fechaFin: ['']
    });
    this.cargarProductosYVentas();
  }

  // ---------------- Cargar productos y ventas en paralelo ----------------
  private cargarProductosYVentas(): void {
    this.cargando = true;
    forkJoin({
      productos: this.ventasService.getProductos(),
      ventas: this.ventasService.listarVentas()
    }).subscribe({
      next: ({ productos, ventas }) => {
        this.productos = productos;
        this.ventas = ventas.map(v => ({ ...v, mostrarDetalles: false }));
        this.totalRegistros = this.ventas.length;
        this.cargarResumenFiltrado(this.ventas);
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.mensajeError = 'Error al cargar productos o ventas';
        this.snackBar.open('❌ Error al cargar productos o ventas', 'Cerrar', { duration: 3000 });
        this.cargando = false;
      }
    });
  }

  // ---------------- Paginación ----------------
  ventasPaginadas(): VentaConDetalles[] {
    const inicio = this.paginaActual * this.tamanoPagina;
    return this.ventas.slice(inicio, inicio + this.tamanoPagina);
  }

  siguientePagina(): void { if (!this.deshabilitarSiguiente()) this.paginaActual++; }
  paginaAnterior(): void { if (!this.deshabilitarAnterior()) this.paginaActual--; }
  deshabilitarAnterior(): boolean { return this.paginaActual <= 0; }
  deshabilitarSiguiente(): boolean { return (this.paginaActual + 1) * this.tamanoPagina >= this.totalRegistros; }
  totalPaginas(): number { return Math.ceil(this.totalRegistros / this.tamanoPagina); }
  toggleDetalles(venta: VentaConDetalles): void { venta.mostrarDetalles = !venta.mostrarDetalles; }

  // ---------------- Filtros ----------------
  filtrar(): void {
    const { sedeId, fechaInicio, fechaFin } = this.filtroForm.value;

    this.ventasService.listarVentas().subscribe({
      next: (data: VentaConDetallesDTO[]) => {
        let filtradas = data.map(v => ({ ...v, mostrarDetalles: false }));
        if (sedeId) filtradas = filtradas.filter(v => v.sedeId === Number(sedeId));
        if (fechaInicio && fechaFin) {
          const inicio = new Date(fechaInicio);
          const fin = new Date(fechaFin);
          filtradas = filtradas.filter(v => {
            const fechaVenta = new Date(v.fecha);
            return fechaVenta >= inicio && fechaVenta <= fin;
          });
        }
        this.ventas = filtradas;
        this.totalRegistros = this.ventas.length;
        this.paginaActual = 0;
        this.cargarResumenFiltrado(this.ventas);
      },
      error: () => this.snackBar.open('❌ Error al filtrar ventas', 'Cerrar', { duration: 3000 })
    });
  }

  // ---------------- Resumen ----------------
  cargarResumen(): void {
    this.ventasService.obtenerResumenVentas().subscribe({
      next: data => this.resumen = { totalVentas: data.totalVentas ?? 0, montoTotal: data.montoTotal ?? 0 },
      error: () => this.resumen = { totalVentas: 0, montoTotal: 0 }
    });
  }

  private cargarResumenFiltrado(ventasFiltradas: VentaConDetalles[]): void {
    const totalVentas = ventasFiltradas.length;
    const montoTotal = ventasFiltradas.reduce((sum, v) => sum + v.total, 0);
    this.resumen = { totalVentas, montoTotal };
  }

  // ---------------- Exportar CSV ----------------
  private prepararDatosParaCSV(): any[] {
    return this.ventas.flatMap((v: VentaConDetalles) => {
      const detalles: DetalleVentaDTO[] = v.detalles?.length
        ? v.detalles
        : [{ productoId: 0, nombreProducto: 'N/A', cantidad: 0, precioUnitario: 0, subtotal: 0 }];

      return detalles.map((d: DetalleVentaDTO) => {
        const producto = this.productos.find(p => p.id === d.productoId);
        const nombreFinal = d.nombreProducto ?? producto?.nombre ?? `Producto ${d.productoId}`;
        const precioCompra = producto?.precioCompra ?? d.precioCompra ?? 0;

        return {
          id: v.id ?? 0,
          fecha: this.datePipe.transform(v.fecha, 'dd/MM/yyyy HH:mm:ss') || '',
          total: this.decimalPipe.transform(v.total ?? 0, '1.2-2') || '0.00',
          cliente: `${v.nombreCliente ?? 'N/A'} (${v.emailCliente ?? 'N/A'})`,
          sede: `${v.nombreSede ?? 'N/A'} (${v.direccionSede ?? 'N/A'})`,
          usuario: `${v.nombreUsuario ?? 'N/A'} (${v.emailUsuario ?? 'N/A'})`,
          producto: nombreFinal,
          cantidad: d.cantidad ?? 0,
          precioUnitario: this.decimalPipe.transform(d.precioUnitario ?? 0, '1.2-2') || '0.00',
          precioCompra: this.decimalPipe.transform(precioCompra, '1.2-2'),
          subtotal: this.decimalPipe.transform(d.subtotal ?? 0, '1.2-2') || '0.00',
          ganancia: this.decimalPipe.transform(((d.precioUnitario ?? 0) - precioCompra) * (d.cantidad ?? 0), '1.2-2')
        };
      });
    });
  }

  exportarCSV(): void {
    const datos = this.prepararDatosParaCSV();
    if (!datos.length) {
      this.snackBar.open('❌ No hay datos para exportar', 'Cerrar', { duration: 3000 });
      return;
    }

    const cabeceras = [
      'id','fecha','total','cliente','sede','usuario','producto','cantidad','precioUnitario','precioCompra','subtotal','ganancia'
    ].join(';');

    const filas = datos
      .map(d => Object.values(d)
        .map(v => `"${String(v).replace(/"/g, '""')}"`)
        .join(';')
      )
      .join('\n');

    const csv = '\uFEFF' + cabeceras + '\n' + filas;
    saveAs(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), 'ventas_completas.csv');
    this.snackBar.open('✅ CSV exportado correctamente', 'Cerrar', { duration: 3000 });
  }

  // ---------------- Helper para nombre de producto ----------------
  getNombreProducto(productoId: number, nombre?: string): string {
    return nombre ?? this.productos.find(p => p.id === productoId)?.nombre ?? `Producto ${productoId}`;
  }
}
