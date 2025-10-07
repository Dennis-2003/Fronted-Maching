import { Component, OnInit } from '@angular/core';
import { ClienteService, Cliente } from '../../services/clienteService';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  cargando = true;

  nuevoCliente: Cliente = { nombre: '', email: '', telefono: '' };

  displayedColumns: string[] = ['nombre', 'email', 'telefono', 'acciones'];

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: data => {
        this.clientes = data;
        this.cargando = false;
      },
      error: err => {
        console.error('Error al cargar clientes', err);
        this.cargando = false;
      }
    });
  }

  agregarCliente(): void {
    if (!this.nuevoCliente.nombre || !this.nuevoCliente.email) return;
    this.clienteService.agregarCliente(this.nuevoCliente).subscribe({
      next: cliente => {
        this.clientes.push(cliente);
        this.nuevoCliente = { nombre: '', email: '', telefono: '' };
      },
      error: err => console.error('Error al agregar cliente', err)
    });
  }

  eliminarCliente(id?: number): void {
    if (!id) return;
    this.clienteService.eliminarCliente(id).subscribe({
      next: () => {
        this.clientes = this.clientes.filter(c => c.id !== id);
      },
      error: err => console.error('Error al eliminar cliente', err)
    });
  }
}
