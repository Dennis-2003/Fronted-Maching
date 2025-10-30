import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProveedorService, Proveedor } from '../../services/proveedorService';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores.component.html',
  styleUrls: ['./proveedores.component.css']
})
export class ProveedoresComponent implements OnInit {

  proveedores: Proveedor[] = [];
  nuevoProveedor: Proveedor = { nombre: '', ruc: '', telefono: '', direccion: '' };

  constructor(private proveedorService: ProveedorService) {}

  ngOnInit(): void {
    this.cargarProveedores();
  }

  cargarProveedores(): void {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        // Si el backend devuelve datos en formato HATEOAS
        this.proveedores = data._embedded?.proveedorDTOList || data;
        console.log('✅ Proveedores cargados:', this.proveedores);
      },
      error: (err) => {
        console.error('❌ Error al cargar proveedores:', err);
        alert('Error al cargar los proveedores.');
      }
    });
  }

  agregarProveedor(): void {
    if (!this.nuevoProveedor.nombre || !this.nuevoProveedor.ruc) {
      alert('Por favor, complete los campos obligatorios.');
      return;
    }

    this.proveedorService.crearProveedor(this.nuevoProveedor).subscribe({
      next: (data) => {
        console.log('✅ Proveedor creado:', data);
        alert('Proveedor registrado correctamente.');
        this.nuevoProveedor = { nombre: '', ruc: '', telefono: '', direccion: '' };
        this.cargarProveedores();
      },
      error: (err) => {
        console.error('❌ Error al crear proveedor:', err);
        alert('Error al registrar el proveedor.');
      }
    });
  }

  eliminarProveedor(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este proveedor?')) {
      this.proveedorService.eliminarProveedor(id).subscribe({
        next: () => {
          console.log('🗑️ Proveedor eliminado con ID:', id);
          alert('Proveedor eliminado correctamente.');
          this.cargarProveedores();
        },
        error: (err) => {
          console.error('❌ Error al eliminar proveedor:', err);
          alert('Error al eliminar el proveedor.');
        }
      });
    }
  }
}
