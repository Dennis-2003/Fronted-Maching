import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { VentasService, DetalleVenta, Venta } from '../../services/VentaService';
import { ClienteService, Cliente } from '../../services/clienteService';
import { ProductoService, Producto } from '../../services/productoService';
import { SedeService, Sede } from '../../services/sedeService';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent implements OnInit {

  ventaForm: FormGroup;
  clientes: Cliente[] = [];
  productos: Producto[] = [];
  sedes: Sede[] = []; // ✅ Arreglo de sedes
  detalles: DetalleVenta[] = [];
  nuevoCliente: Cliente = { nombre: '', email: '', telefono: '' };

  constructor(
    private fb: FormBuilder,
    private ventasService: VentasService,
    private clienteService: ClienteService,
    private productoService: ProductoService,
    private sedeService: SedeService
  ) {
    this.ventaForm = this.fb.group({
      clienteId: [null, Validators.required],
      usuarioId: [1, Validators.required], // Por defecto
      sedeId: [null] // Sede opcional
    });
  }

  ngOnInit() {
    this.cargarClientes();
    this.cargarProductos();
    this.cargarSedes(); // ✅ Cargar sedes al iniciar
  }

  cargarClientes() {
    this.clienteService.listarClientes().subscribe({
      next: res => this.clientes = res,
      error: () => alert('Error al cargar clientes')
    });
  }

  cargarProductos() {
    this.productoService.listarProductos().subscribe({
      next: res => this.productos = res,
      error: () => alert('Error al cargar productos')
    });
  }

  cargarSedes() {
    this.sedeService.getSedes().subscribe({
      next: res => this.sedes = res,
      error: () => alert('Error al cargar sedes')
    });
  }

  agregarDetalle(productoId: number, cantidad: number) {
    if (!productoId || cantidad <= 0) {
      alert('Seleccione un producto y una cantidad válida');
      return;
    }

    const producto = this.productos.find(p => p.id === productoId);
    if (!producto) {
      alert('Producto no encontrado');
      return;
    }

    const existente = this.detalles.find(d => d.productoId === productoId);
    if (existente) {
      existente.cantidad += cantidad;
      existente.subtotal = existente.cantidad * (existente.precioUnitario ?? 0);
    } else {
      this.detalles.push({
        productoId,
        cantidad,
        precioUnitario: producto.precioVenta ?? 0,
        subtotal: (producto.precioVenta ?? 0) * cantidad
      });
    }
  }

  eliminarDetalle(productoId: number) {
    this.detalles = this.detalles.filter(d => d.productoId !== productoId);
  }

  calcularTotal(): number {
    return this.detalles.reduce((total, d) => total + (d.subtotal ?? 0), 0);
  }

  getDetallesConNombre() {
    return this.detalles.map(d => ({
      ...d,
      nombre: this.productos.find(p => p.id === d.productoId)?.nombre ?? 'Desconocido'
    }));
  }

  registrarVenta() {
    if (this.ventaForm.invalid) {
      alert('Complete todos los campos requeridos.');
      return;
    }

    if (this.detalles.length === 0) {
      alert('Agregue al menos un producto a la venta.');
      return;
    }

    const venta: Venta = {
      clienteId: this.ventaForm.value.clienteId,
      usuarioId: this.ventaForm.value.usuarioId,
      sedeId: this.ventaForm.value.sedeId ?? null, // sede opcional
      detalles: this.detalles.map(d => ({
        productoId: d.productoId,
        cantidad: d.cantidad,
        precioUnitario: d.precioUnitario ?? 0,
        subtotal: d.subtotal ?? (d.cantidad * (d.precioUnitario ?? 0))
      })),
      total: this.calcularTotal()
    };

    this.ventasService.registrarVenta(venta).subscribe({
      next: () => {
        alert('✅ Venta registrada con éxito');
        this.detalles = [];
        this.ventaForm.reset({ usuarioId: 1, sedeId: null });
      },
      error: (err) => {
        console.error('Error al registrar venta:', err);
        alert('❌ Error al registrar la venta. Revisa la consola para más detalles.');
      }
    });
  }

  registrarCliente() {
    if (!this.nuevoCliente.nombre || !this.nuevoCliente.email) {
      alert('Complete los datos del nuevo cliente');
      return;
    }

    this.clienteService.crearCliente(this.nuevoCliente).subscribe({
      next: (clienteCreado) => {
        this.clientes.push(clienteCreado);
        this.ventaForm.patchValue({ clienteId: clienteCreado.id });
        alert('Cliente creado con éxito');
        this.nuevoCliente = { nombre: '', email: '', telefono: '' };
      },
      error: () => alert('Error al crear cliente')
    });
  }

}
