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
  clientes: Cliente[] = [];
  productos: Producto[] = [];
  detalles: { productoId: number; cantidad: number }[] = [];

  constructor(
    private fb: FormBuilder,
    private ventaService: VentaService,
    private clienteService: ClienteService,
    private productoService: ProductoService
  ) {
    this.ventaForm = this.fb.group({
      clienteId: [null, Validators.required],
      usuarioId: [null, Validators.required], // puedes obtener del localStorage
      sedeId: [null, Validators.required],    // opcional
      detalles: [this.detalles, Validators.required]
    });
  }

  ngOnInit() {
  // Llamamos al método correcto del servicio
  this.clienteService.listarClientes().subscribe(res => this.clientes = res);

  this.productoService.listarProductos().subscribe(res => this.productos = res);

  // Asignar usuario actual automáticamente
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
  if (usuario?.id) {
    this.ventaForm.patchValue({ usuarioId: usuario.id });
  }
}


  getDetalleConProducto() {
  return this.detalles.map(d => {
    const prod = this.productos.find(p => p.id === d.productoId);
    return {
      ...d,
      nombre: prod?.nombre || '',
      precioVenta: prod?.precioVenta || 0,
      subtotal: (prod?.precioVenta || 0) * d.cantidad
    };
  });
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


  registrarVenta() {
    if (this.ventaForm.invalid) {
      alert('Complete todos los campos');
      return;
    }

    const venta: VentaRequest = this.ventaForm.value;

    this.ventaService.registrarVenta(venta).subscribe({
      next: () => {
        alert('Venta registrada con éxito');
        this.detalles = [];
        this.ventaForm.get('detalles')?.setValue([]);
      },
      error: () => alert('Error al registrar la venta')
    });
  }
}
