import { Component, OnInit } from '@angular/core';
import { VentasService } from '../../services/VentaService';
@Component({
  selector: 'app-ventas',
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent implements OnInit {

  ventas: any[] = [];
  ventaSeleccionada: any = null;

  constructor(private ventasService: VentasService) { }

  ngOnInit(): void {
    this.cargarVentas();
  }

  // Cargar todas las ventas
  cargarVentas(): void {
    this.ventasService.listarVentas().subscribe({
      next: (data) => this.ventas = data,
      error: (err) => console.error('Error al cargar ventas', err)
    });
  }

  // Seleccionar una venta para ver detalles
  verVenta(venta: any): void {
    this.ventaSeleccionada = venta;
  }

  // Eliminar una venta
  eliminarVenta(id: number): void {
    if (confirm('¿Desea eliminar esta venta?')) {
      this.ventasService.eliminarVenta(id).subscribe({
        next: () => {
          this.ventas = this.ventas.filter(v => v.id !== id);
          if (this.ventaSeleccionada?.id === id) {
            this.ventaSeleccionada = null;
          }
        },
        error: (err) => console.error('Error al eliminar venta', err)
      });
    }
  }
}
