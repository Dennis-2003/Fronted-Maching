// src/app/components/productos/productos.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService,Producto } from '../../services/productoService';
import { SedeService } from '../../services/sedeService';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  sedes: any[] = [];
  nuevoProducto: any = {
    nombre: '',
    descripcion: '',
    precioCompra: null,
    precioVenta: null,
    stock: 0,
    stockMinimo: '',
    categoriaId: null,
    sedeId: null
  };

  constructor(
    private productoService: ProductoService,
    private sedeService: SedeService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarSedes();
  }

  cargarProductos(): void {
    this.productoService.listarProductos().subscribe({
      next: data => {
        console.log('Productos:', data);
        this.productos = data;
      },
      error: err => console.error('Error al cargar productos', err)
    });
  }

  cargarSedes(): void {
    this.sedeService.getSedes().subscribe({
      next: data => {
        console.log('Sedes:', data);
        this.sedes = data;
      },
      error: err => console.error('Error al cargar sedes', err)
    });
  }

  agregarProducto(): void {
    if (!this.nuevoProducto.nombre) return alert('El nombre es obligatorio.');
const payload: Producto = {
  nombre: this.nuevoProducto.nombre,
  descripcion: this.nuevoProducto.descripcion || undefined,
  precioCompra: this.nuevoProducto.precioCompra || undefined,
  precioVenta: this.nuevoProducto.precioVenta || undefined,
  stock: Number(this.nuevoProducto.stock) || 0,
  stockMinimo: this.nuevoProducto.stockMinimo || undefined,
  categoria: this.nuevoProducto.categoriaId ? { id: this.nuevoProducto.categoriaId } : undefined,
  sede: this.nuevoProducto.sedeId ? { id: this.nuevoProducto.sedeId } : undefined
};

this.productoService.crearProducto(payload).subscribe({
  next: (res: Producto) => {
    this.cargarProductos();
    this.resetForm();
  },
  error: (err: any) => console.error('Error creando producto:', err)
});

  }

  eliminarProducto(id?: number): void {
    if (!id) return;
    if (!confirm('¿Eliminar este producto?')) return;

    this.productoService.eliminarProducto(id).subscribe({
      next: () => this.cargarProductos(),
      error: err => console.error('Error eliminando producto', err)
    });
  }

  resetForm(): void {
    this.nuevoProducto = {
      nombre: '',
      descripcion: '',
      precioCompra: null,
      precioVenta: null,
      stock: 0,
      stockMinimo: '',
      categoriaId: null,
      sedeId: null
    };
  }
}
