import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VentasService } from '../../services/VentaService';
import { ClienteService, Cliente } from '../../services/clienteService';
import { ProductoService, Producto } from '../../services/productoService';
import { FormsModule } from '@angular/forms'; // ✅ IMPORTANTE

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
  detalles: { productoId: number; cantidad: number }[] = [];
  nuevoCliente: Cliente = { nombre: '', email: '', telefono: '' };

  constructor(
    private fb: FormBuilder,
    private ventasService: VentasService,
    private clienteService: ClienteService,
    private productoService: ProductoService
  ) {
    this.ventaForm = this.fb.group({
      clienteId: [null, Validators.required],
      usuarioId: [1, Validators.required],
      sedeId: [1, Validators.required],
      detalles: [this.detalles, Validators.required]
    });
  }

  ngOnInit() {
    this.clienteService.listarClientes().subscribe(res => this.clientes = res);
    this.productoService.listarProductos().subscribe(res => this.productos = res);
  }

  agregarDetalle(productoId: number, cantidad: number) {
    if (!productoId || cantidad <= 0) return;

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

  calcularTotal(): number {
    return this.detalles.reduce((total, d) => {
      const prod = this.productos.find(p => p.id === d.productoId);
      return total + (prod?.precioVenta || 0) * d.cantidad;
    }, 0);
  }

  getDetalleConProducto() {
    return this.detalles.map(d => {
      const prod = this.productos.find(p => p.id === d.productoId);
      return {
        productoId: d.productoId,
        nombre: prod?.nombre || 'Desconocido',
        precioVenta: prod?.precioVenta || 0,
        cantidad: d.cantidad,
        subtotal: (prod?.precioVenta || 0) * d.cantidad
      };
    });
  }

  registrarVenta() {
    if (this.ventaForm.invalid || this.detalles.length === 0) {
      alert('Complete todos los campos y agregue al menos un producto');
      return;
    }

    const venta = {
      ...this.ventaForm.value,
      total: this.calcularTotal()
    };

    this.ventasService.registrarVenta(venta).subscribe({
      next: () => {
        alert('Venta registrada con éxito');
        this.detalles = [];
        this.ventaForm.get('detalles')?.setValue([]);
      },
      error: (err) => console.error('Error al registrar venta', err)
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
