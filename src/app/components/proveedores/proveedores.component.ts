import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ProveedorService, Proveedor } from '../../services/proveedorService';
import { ProveedorDialogComponent } from './proveedor-dialog.component';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './proveedores.component.html',
  styleUrls: ['./proveedores.component.css']
})
export class ProveedoresComponent implements OnInit {
  displayedColumns: string[] = ['nombre', 'ruc', 'telefono', 'direccion', 'acciones'];
  proveedores: Proveedor[] = [];

  constructor(
    private proveedorService: ProveedorService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarProveedores();
  }

  cargarProveedores(): void {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => (this.proveedores = data),
      error: (err) => console.error('Error al cargar proveedores', err)
    });
  }

  agregarProveedor(): void {
    const dialogRef = this.dialog.open(ProveedorDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.proveedorService.agregarProveedor(result).subscribe({
          next: () => this.cargarProveedores(),
          error: (err) => console.error('Error al agregar proveedor', err)
        });
      }
    });
  }

  eliminarProveedor(id: number): void {
    if (confirm('¿Deseas eliminar este proveedor?')) {
      this.proveedorService.eliminarProveedor(id).subscribe({
        next: () => this.cargarProveedores(),
        error: (err) => console.error('Error al eliminar proveedor', err)
      });
    }
  }
}
