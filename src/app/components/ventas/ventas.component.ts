import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VentasService, VentaRequest } from '../../services/VentaService';
import { ClienteService, Cliente } from '../../services/clienteService';
import { ProductoService, Producto } from '../../services/productoService';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent implements OnInit {

  ventaForm: FormGroup;
  clienteForm: FormGroup;

  clientes: Cliente[] = [];
  productos: Producto[] = [];
  detalles: { productoId: number; cantidad: number }[] = [];

  mostrarFormularioCliente = false;

  constructor(
    private fb: FormBuilder,
    private ventasService: VentasService,
    private clienteService: ClienteService,
    private productoService: ProductoService
  ) {
    // Formulario principal de venta
    this.ventaForm = this.fb.group({
      clienteId: [null, Validators.required],
      usuarioId: [null, Validators.required],
      sedeId: [null],
      detalles: [this.detalles, Validators.required]
    });

    // Formulario para agregar nuevo cliente
    this.clienteForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarClientes();
    this.cargarProductos();

    // Obtener usuario logueado (si existe en localStorage)
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    if (usuario?.id) {
      this.ventaForm.patchValue({ usuarioId: usuario.id });
    }
  }

  // 🔹 Cargar datos desde servicios
  cargarClientes(): void {
    this.clienteService.listarClientes().subscribe({
      next: res => this.clientes = res,
      error: err => console.error('Error al cargar clientes', err)
    });
  }

  cargarProductos(): void {
    this.productoService.listarProductos().subscribe({
      next: res => this.productos = res,
      error: err => console.error('Error al cargar productos', err)
    });
  }

  // 🔹 Agregar detalle de producto
  agregarDetalle(productoId: number, cantidad: number): void {
    if (!productoId || !cantidad || cantidad <= 0) return;

    const index = this.detalles.findIndex(d => d.productoId === productoId);
    if (index >= 0) {
      this.detalles[index].cantidad += cantidad;
    } else {
      this.detalles.push({ productoId, cantidad });
    }

    this.ventaForm.get('detalles')?.setValue(this.detalles);
  }

  // 🔹 Quitar producto de la venta
  eliminarDetalle(productoId: number): void {
    this.detalles = this.detalles.filter(d => d.productoId !== productoId);
    this.ventaForm.get('detalles')?.setValue(this.detalles);
  }

  // 🔹 Obtener detalles con información del producto
  getDetalleConProducto() {
    return this.detalles.map(d => {
      const prod = this.productos.find(p => p.id === d.productoId);
      return {
        productoId: d.productoId,
        nombre: prod?.nombre || 'Desconocido',
        cantidad: d.cantidad,
        precioVenta: prod?.precioVenta || 0,
        subtotal: (prod?.precioVenta || 0) * d.cantidad
      };
    });
  }

  // 🔹 Calcular total
  calcularTotal(): number {
    return this.detalles.reduce((total, d) => {
      const prod = this.productos.find(p => p.id === d.productoId);
      return total + (prod?.precioVenta || 0) * d.cantidad;
    }, 0);
  }

  // 🔹 Registrar venta
  registrarVenta(): void {
    if (this.ventaForm.invalid || this.detalles.length === 0) {
      alert('Complete todos los campos y agregue al menos un producto.');
      return;
    }

    const venta: VentaRequest = this.ventaForm.value;

    this.ventasService.registrarVenta(venta).subscribe({
      next: () => {
        alert('✅ Venta registrada con éxito');
        this.detalles = [];
        this.ventaForm.reset({ usuarioId: this.ventaForm.value.usuarioId });
      },
      error: () => alert('❌ Error al registrar la venta')
    });
  }

  // 🔹 Crear nuevo cliente
  crearCliente(): void {
    if (this.clienteForm.invalid) {
      alert('Complete todos los datos del cliente.');
      return;
    }

    const nuevoCliente = this.clienteForm.value;

    this.clienteService.crearCliente(nuevoCliente).subscribe({
      next: () => {
        alert('🟢 Cliente creado con éxito');
        this.clienteForm.reset();
        this.mostrarFormularioCliente = false;
        this.cargarClientes();
      },
      error: () => alert('❌ Error al crear cliente')
    });
  }
}
