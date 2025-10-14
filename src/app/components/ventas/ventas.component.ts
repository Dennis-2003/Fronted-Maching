import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ Importa FormsModule aquí
import { VentasService, Venta, DetalleVenta } from '../../services/VentaService';

@Component({
  selector: 'app-ventas',
  standalone: true, // ✅ importante si usas standalone
  imports: [CommonModule, FormsModule], // ✅ agrega FormsModule aquí
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent implements OnInit {

  ventas: Venta[] = [];
  nuevaVenta: Venta = {
    clienteId: 0,
    usuarioId: 0,
    sedeId: 0,
    total: 0,
    detalles: []
  };

  constructor(private ventasService: VentasService) {}

  ngOnInit(): void {
    this.listarVentas();
  }

  listarVentas(): void {
    this.ventasService.listarVentas().subscribe({
      next: (data) => this.ventas = data,
      error: (err) => console.error('Error al listar ventas', err)
    });
  }

  agregarDetalle(): void {
    this.nuevaVenta.detalles.push({ productoId: 0, cantidad: 0, precioUnitario: 0, subtotal: 0 });
  }

  registrarVenta(): void {
    this.nuevaVenta.total = this.nuevaVenta.detalles.reduce(
      (acc, d) => acc + (d.precioUnitario ?? 0) * (d.cantidad ?? 0), 0
    );

    this.ventasService.registrarVenta(this.nuevaVenta).subscribe({
      next: (v) => {
        console.log('Venta registrada', v);
        this.listarVentas();
        this.nuevaVenta = { clienteId: 0, usuarioId: 0, sedeId: 0, total: 0, detalles: [] };
      },
      error: (err) => console.error('Error al registrar venta', err)
    });
  }

  eliminarVenta(id?: number): void {
    if (!id) return;
    this.ventasService.eliminarVenta(id).subscribe({
      next: () => this.listarVentas(),
      error: (err) => console.error('Error al eliminar venta', err)
    });
  }
}
