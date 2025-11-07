import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VentasService, DetalleVentaRequest, VentaRequest } from '../../services/VentaService';
import { ClienteService, Cliente } from '../../services/clienteService';
import { ProductoService, Producto } from '../../services/productoService';
import { UsuarioService } from '../../services/usuarioService';
import { SedeService } from '../../services/sedeService';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';

interface DetalleVenta {
  producto: Producto;
  cantidad: number;
  subtotal: number;
}

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatSnackBarModule],
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent implements OnInit {
  clientes: Cliente[] = [];
  productos: Producto[] = [];
  usuarios: any[] = []; // usamos any[] porque no tenemos modelo Usuario
  sedes: any[] = [];    // usamos any[] porque no tenemos modelo Sede

  clienteSeleccionado: Cliente | null = null;
  clienteNuevo: Cliente = { nombre: '', email: '', telefono: '' };
  productoSeleccionado: Producto | null = null;
  usuarioSeleccionado: any = null; // any para no dar error
  sedeSeleccionada: any = null;    // any para no dar error

  detalles: DetalleVenta[] = [];
  totalVenta = 0;
  modoNuevoCliente = false;

  constructor(
    private ventasService: VentasService,
    private clienteService: ClienteService,
    private productoService: ProductoService,
    private usuarioService: UsuarioService,
    private sedeService: SedeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.cargarClientes();
    this.cargarProductos();
    this.cargarUsuarios();
    this.cargarSedes();
  }

  cargarClientes(): void {
    this.clienteService.listarClientes().subscribe({
      next: data => this.clientes = data,
      error: () => this.snackBar.open('❌ Error al cargar clientes', 'Cerrar', { duration: 3000 })
    });
  }

  cargarProductos(): void {
    this.productoService.listarProductos().subscribe({
      next: data => this.productos = data,
      error: () => this.snackBar.open('❌ Error al cargar productos', 'Cerrar', { duration: 3000 })
    });
  }

  cargarUsuarios(): void {
    this.usuarioService.listarUsuarios().subscribe({
      next: data => this.usuarios = data, // service ya devuelve array limpio
      error: () => this.snackBar.open('❌ Error al cargar usuarios', 'Cerrar', { duration: 3000 })
    });
  }

  cargarSedes(): void {
    this.sedeService.getSedes().subscribe({
      next: data => this.sedes = data, // service ya devuelve array limpio
      error: () => this.snackBar.open('❌ Error al cargar sedes', 'Cerrar', { duration: 3000 })
    });
  }

  agregarDetalle(producto: Producto | null): void {
    if (!producto) return;
    const existente = this.detalles.find(d => d.producto.id === producto.id);
    if (existente) {
      existente.cantidad++;
      existente.subtotal = existente.cantidad * (producto.precioVenta ?? 0);
    } else {
      this.detalles.push({ producto, cantidad: 1, subtotal: producto.precioVenta ?? 0 });
    }
    this.calcularTotal();
  }

  eliminarDetalle(index: number): void {
    this.detalles.splice(index, 1);
    this.calcularTotal();
  }

  calcularTotal(): void {
    this.totalVenta = this.detalles.reduce((sum, d) => sum + d.subtotal, 0);
  }

  registrarCliente(): void {
    if (!this.clienteNuevo.nombre) {
      this.snackBar.open('⚠️ El nombre del cliente es obligatorio.', 'Cerrar', { duration: 3000 });
      return;
    }
    this.clienteService.guardarCliente(this.clienteNuevo).subscribe({
      next: clienteCreado => {
        this.clientes.push(clienteCreado);
        this.clienteSeleccionado = clienteCreado;
        this.modoNuevoCliente = false;
        this.clienteNuevo = { nombre: '', email: '', telefono: '' };
        this.snackBar.open('✅ Cliente registrado correctamente.', 'Cerrar', { duration: 3000 });
      },
      error: () => this.snackBar.open('❌ Error al registrar cliente.', 'Cerrar', { duration: 3000 })
    });
  }

  private construirVenta(): VentaRequest | null {
    if (this.detalles.length === 0) {
      this.snackBar.open('⚠️ Agregue al menos un producto.', 'Cerrar', { duration: 3000 });
      return null;
    }
    if (!this.clienteSeleccionado && !this.clienteNuevo.nombre) {
      this.snackBar.open('⚠️ Complete los datos del cliente.', 'Cerrar', { duration: 3000 });
      return null;
    }
    if (!this.usuarioSeleccionado || !this.usuarioSeleccionado.id) {
      this.snackBar.open('⚠️ Seleccione un usuario que realiza la venta.', 'Cerrar', { duration: 3000 });
      return null;
    }

    const sedeId = this.sedeSeleccionada?.id ?? this.usuarioSeleccionado.sede?.id;
    if (!sedeId) {
      this.snackBar.open('⚠️ No se ha podido determinar la sede.', 'Cerrar', { duration: 3000 });
      return null;
    }

    const detallesRequest: DetalleVentaRequest[] = this.detalles.map(d => ({
      productoId: d.producto.id ?? 0,
      cantidad: d.cantidad,
      precioUnitario: d.producto.precioVenta ?? 0
    }));

    return {
      clienteId: this.clienteSeleccionado?.id,
      clienteNombre: this.clienteSeleccionado ? undefined : this.clienteNuevo.nombre,
      clienteEmail: this.clienteSeleccionado ? undefined : this.clienteNuevo.email,
      clienteTelefono: this.clienteSeleccionado ? undefined : this.clienteNuevo.telefono,
      usuarioId: this.usuarioSeleccionado.id!, // 🔹 operador ! asegura que no sea undefined
      sedeId,
      detalles: detallesRequest
    };
  }

  registrarVenta(): void {
    const venta = this.construirVenta();
    if (!venta) return;
    this.ventasService.registrarVenta(venta).subscribe({
      next: () => {
        this.snackBar.open('✅ Venta registrada correctamente.', 'Cerrar', { duration: 3000 });
        this.resetFormulario();
      },
      error: err => {
        console.error('Error al registrar venta:', err);
        this.snackBar.open('❌ Error al registrar venta. Revisa los datos.', 'Cerrar', { duration: 4000 });
      }
    });
  }

  private resetFormulario(): void {
    this.detalles = [];
    this.totalVenta = 0;
    this.clienteSeleccionado = null;
    this.clienteNuevo = { nombre: '', email: '', telefono: '' };
    this.productoSeleccionado = null;
    this.usuarioSeleccionado = null;
    this.sedeSeleccionada = null;
    this.modoNuevoCliente = false;
  }
}
