import { Component, OnInit } from '@angular/core';
import { Producto, ProductoService } from '../../services/productoService';
import { Sede, SedeService } from '../../services/sedeService';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-actual.component.html',
  styleUrls: ['./stock-actual.component.css']
})
export class StockComponent implements OnInit {
  productos: Producto[] = [];
  sedes: Sede[] = [];
  filtroSedeId?: number;

  constructor(
    private productoService: ProductoService,
    private sedeService: SedeService
  ) {}

  ngOnInit(): void {
    this.cargarSedes();
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.listarProductos().subscribe({
      next: (data) => {
        if (this.filtroSedeId) {
          this.productos = data.filter(p => p.sede?.id === this.filtroSedeId);
        } else {
          this.productos = data;
        }
      },
      error: (err) => console.error('Error al cargar productos', err)
    });
  }

  cargarSedes(): void {
    this.sedeService.getSedes().subscribe({
      next: (data) => this.sedes = data,
      error: (err) => console.error('Error al cargar sedes', err)
    });
  }

  filtrarPorSede(): void {
    this.cargarProductos();
  }

  actualizarStock(producto: Producto, nuevoStock: number): void {
    if (!producto.id) return;
    producto.stock = nuevoStock;
    this.productoService.crearProducto(producto).subscribe({
      next: () => alert(`Stock de ${producto.nombre} actualizado a ${nuevoStock}`),
      error: (err) => console.error('Error actualizando stock', err)
    });
  }
}
