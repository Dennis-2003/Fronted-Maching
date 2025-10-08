import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ProveedorService, Proveedor } from '../../services/proveedorService';
import { ProveedorDialogComponent } from './proveedor-dialog.component';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatDialogModule, MatIconModule],
  templateUrl: './proveedores.component.html',
  styleUrls: ['./proveedores.component.css']
})
export class ProveedoresComponent implements OnInit {
  displayedColumns = ['nombre', 'ruc', 'telefono', 'direccion', 'acciones'];
  proveedores: Proveedor[] = [];

  constructor(private proveedorService: ProveedorService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.cargarProveedores();
  }

  cargarProveedores() {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => (this.proveedores = data),
      error: (err) => console.error('Error al cargar proveedores', err)
    });
  }

  abrirDialogo() {
    const dialogRef = this.dialog.open(ProveedorDialogComponent, { width: '400px' });
    dialogRef.afterClosed().subscribe((nuevoProveedor) => {
      if (nuevoProveedor) {
        this.proveedorService.agregarProveedor(nuevoProveedor).subscribe(() => this.cargarProveedores());
      }
    });
  }

  eliminarProveedor(id: number) {
    if (confirm('¿Seguro que deseas eliminar este proveedor?')) {
      this.proveedorService.eliminarProveedor(id).subscribe(() => this.cargarProveedores());
    }
  }
}
