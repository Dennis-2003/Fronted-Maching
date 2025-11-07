// src/app/components/clientes/clientes.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';

import { ClienteService, Cliente } from '../../services/clienteService';
import { ClienteDialogComponent } from './cliente-dialog.component';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule
  ],
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  cargando = true;
  displayedColumns: string[] = ['id', 'nombre', 'email', 'telefono', 'acciones'];

  constructor(private clienteService: ClienteService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.cargando = true;
    this.clienteService.listarClientes().subscribe({
      next: data => {
        console.log('Clientes recibidos:', data);
        this.clientes = data;
        this.cargando = false;
      },
      error: err => {
        console.error('Error al cargar clientes', err);
        this.cargando = false;
      }
    });
  }

  abrirDialogoNuevo() {
    const ref = this.dialog.open(ClienteDialogComponent, {
      width: '420px'
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        // result contiene {nombre, email, telefono}
        this.clienteService.guardarCliente(result).subscribe({
          next: clienteCreado => {
            // backend puede devolver el objeto nuevo; si no, recarga todo
            if (clienteCreado && clienteCreado.id) {
              this.clientes.unshift(clienteCreado);
            } else {
              this.cargarClientes();
            }
          },
          error: err => {
            console.error('Error al guardar cliente', err);
          }
        });
      }
    });
  }

  eliminarCliente(id?: number) {
    if (!id) return;
    if (!confirm('¿Eliminar este cliente?')) return;
    this.clienteService.eliminarCliente(id).subscribe({
      next: () => this.clientes = this.clientes.filter(c => c.id !== id),
      error: err => console.error('Error al eliminar', err)
    });
  }
}
