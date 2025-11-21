import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService, Producto } from '../../services/productoService';
import { Sede, SedeService } from '../../services/sedeService';
import { Categoria, CategoriaService } from '../../services/categoriaService';
import { Proveedor, ProveedorService } from '../../services/proveedorService';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  sedes: Sede[] = [];
  categorias: Categoria[] = [];
  proveedores: Proveedor[] = [];

  // Variables de paginación
  paginaActual: number = 0;
  limite: number = 20;
  tieneMas: boolean = true;

  nuevoProducto: Producto = {
    nombre: '',
    descripcion: '',
    precioCompra: undefined,
    precioVenta: 0,
    stock: 0,
    stockMinimo: '',
    categoria: undefined,
    sede: undefined,
    proveedor: undefined
  };

  constructor(
    private productoService: ProductoService,
    private sedeService: SedeService,
    private categoriaService: CategoriaService,
    private proveedorService: ProveedorService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarSedes();
    this.cargarCategorias();
    this.cargarProveedores();
  }

  cargarProductos(): void {
    this.productoService.listarProductosPagina(this.paginaActual, this.limite).subscribe({
      next: (data) => {
        this.productos = data;
        this.tieneMas = data.length === this.limite; // Si hay menos, ya no hay más páginas
      },
      error: (err) => console.error('Error al cargar productos', err)
    });
  }

  siguientePagina(): void {
    if (!this.tieneMas) return;
    this.paginaActual++;
    this.cargarProductos();
  }

  anteriorPagina(): void {
    if (this.paginaActual === 0) return;
    this.paginaActual--;
    this.cargarProductos();
  }

  cargarSedes(): void {
    this.sedeService.getSedes().subscribe({
      next: (data) => (this.sedes = data),
      error: (err) => console.error('Error al cargar sedes', err)
    });
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (data) => (this.categorias = data),
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }

  cargarProveedores(): void {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        this.proveedores = data._embedded?.proveedorDTOList || [];
        console.log('Proveedores cargados:', this.proveedores);
      },
      error: (err) => console.error('Error al cargar proveedores', err)
    });
  }

  agregarProducto(): void {
    if (!this.nuevoProducto.nombre.trim()) {
      alert('El nombre del producto es obligatorio.');
      return;
    }

    const payload: Producto = {
      nombre: this.nuevoProducto.nombre.trim(),
      descripcion: this.nuevoProducto.descripcion?.trim() || undefined,
      precioCompra: this.nuevoProducto.precioCompra ?? 0,
      precioVenta: this.nuevoProducto.precioVenta ?? 0,
      stock: Number(this.nuevoProducto.stock) || 0,
      stockMinimo: this.nuevoProducto.stockMinimo ?? 0,
      categoria: this.nuevoProducto.categoria ? { id: this.nuevoProducto.categoria.id } : undefined,
      sede: this.nuevoProducto.sede ? { id: this.nuevoProducto.sede.id } : undefined,
      proveedor: this.nuevoProducto.proveedor ? { id: this.nuevoProducto.proveedor.id } : undefined
    };

    this.productoService.crearProducto(payload).subscribe({
      next: () => {
        alert('Producto agregado correctamente.');
        this.cargarProductos();
        this.resetForm();
      },
      error: (err) => {
        console.error('Error creando producto:', err);
        alert('Error al crear producto.');
      }
    });
  }

  eliminarProducto(id?: number): void {
    if (!id) return;
    if (!confirm('¿Eliminar este producto?')) return;

    this.productoService.eliminarProducto(id).subscribe({
      next: () => {
        alert('Producto eliminado correctamente.');
        this.cargarProductos();
      },
      error: (err) => {
        console.error('Error eliminando producto', err);
        alert('Error al eliminar producto.');
      }
    });
  }

  resetForm(): void {
    this.nuevoProducto = {
      nombre: '',
      descripcion: '',
      precioCompra: undefined,
      precioVenta: 0,
      stock: 0,
      stockMinimo: '',
      categoria: undefined,
      sede: undefined,
      proveedor: undefined
    };
  }
}
