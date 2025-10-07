import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- IMPORTA FormsModule
import { ClienteService, Cliente } from '../../services/clienteService';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- AGREGALO AQUÍ
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  cargando = true;

  nuevoCliente: Cliente = { id: 0, nombre: '', apellido: '', correo: '', telefono: '' };

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: (data) => {
        console.log('Clientes recibidos:', data);
        this.clientes = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar clientes', err);
        this.cargando = false;
      }
    });
  }

  agregarCliente(): void {
    if (!this.nuevoCliente.nombre || !this.nuevoCliente.apellido) return;
    this.clienteService.agregarCliente(this.nuevoCliente).subscribe({
      next: (cliente) => {
        this.clientes.push(cliente);
        this.nuevoCliente = { id: 0, nombre: '', apellido: '', correo: '', telefono: '' };
      },
      error: (err) => console.error('Error al agregar cliente', err)
    });
  }

  eliminarCliente(id: number): void {
    this.clienteService.eliminarCliente(id).subscribe({
      next: () => {
        this.clientes = this.clientes.filter(c => c.id !== id);
      },
      error: (err) => console.error('Error al eliminar cliente', err)
    });
  }
}
