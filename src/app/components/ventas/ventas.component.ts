import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VentaService, VentaRequest } from '../../services/VentaService';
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
    private ventaService: VentaService,
    private clienteService: ClienteService,
    private productoService: ProductoService
  ) {
    // Formulario principal de venta
    this.ventaForm = this.fb.group({
      clienteId: [null, Validators.required],
      usuarioId: [1], // opcional si tienes login
      sedeId: [1],
      detalles: [this.detalles, Validators.required]
    });

    // Formulario para crear nuevo cliente
    this.clienteForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.cargarClientesYProductos();
  }

  cargarClientesYProductos() {
    this.clienteService.listarClientes().subscribe(res => this.clientes = res);
    this.productoService.listarProductos().subscribe(res => this.productos = res);
  }

  // -------------------------------
  // 🔹 Lógica de los detalles
  // -------------------------------
  agregarDetalle(productoId: number, cantidad: number) {
    if (!productoId || !cantidad || cantidad <= 0) return;

    const index = this.detalles.findIndex(d => d.productoId === productoId);
    if (index >= 0) {
      this.detalles[index].cantidad += cantidad;
    } else {
      this.detalles.push({ productoId, cantidad });
    }
    this.ventaForm.get('detalles')?.setValue(this.detalles);
  }

  eliminarDetalle(productoId: number) {
    this.detalles = this.detalles.filter(d => d.productoId !== productoId);
    this.ventaForm.get('detalles')?.setValue(this.detalles);
  }

  getDetalleConProducto() {
    return this.detalles.map(d => {
      const prod = this.productos.find(p => p.id === d.productoId);
      return {
        productoId: d.productoId,
        nombre: prod?.nombre || 'Producto desconocido',
        cantidad: d.cantidad,
        precioVenta: prod?.precioVenta || 0,
        subtotal: (prod?.precioVenta || 0) * d.cantidad
      };
    });
  }

  calcularTotal(): number {
    return this.getDetalleConProducto().reduce((total, d) => total + d.subtotal, 0);
  }

  // -------------------------------
  // 🔹 Registrar venta
  // -------------------------------
  registrarVenta() {
    if (this.ventaForm.invalid || this.detalles.length === 0) {
      alert('Complete todos los campos y agregue productos.');
      return;
    }

    const venta: VentaRequest = {
      clienteId: this.ventaForm.value.clienteId,
      total: this.calcularTotal(),
      detalles: this.getDetalleConProducto()
    };

    this.ventaService.registrarVenta(venta).subscribe({
      next: () => {
        alert('✅ Venta registrada con éxito');
        this.detalles = [];
        this.ventaForm.reset();
        this.cargarClientesYProductos();
      },
      error: () => alert('❌ Error al registrar la venta')
    });
  }

  // -------------------------------
  // 🔹 Crear nuevo cliente
  // -------------------------------
  crearCliente() {
    if (this.clienteForm.invalid) {
      alert('Complete los datos del cliente correctamente.');
      return;
    }

    const nuevoCliente: Cliente = this.clienteForm.value;

    this.clienteService.crearCliente(nuevoCliente).subscribe({
      next: (clienteCreado) => {
        alert('✅ Cliente agregado correctamente');
        this.mostrarFormularioCliente = false;
        this.clienteForm.reset();
        this.clientes.push(clienteCreado);
        this.ventaForm.patchValue({ clienteId: clienteCreado.id });
      },
      error: () => alert('❌ Error al crear el cliente')
    });
  }
}
