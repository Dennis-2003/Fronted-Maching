import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriaService, Categoria } from '../../services/categoriaService';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.component.html',
  styleUrls: ['./categorias.component.css']
})
export class CategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  nuevaCategoria: Categoria = { nombre: '', descripcion: '' };
  cargando = false;

  constructor(private categoriaService: CategoriaService) {}

  ngOnInit(): void {
    this.cargarCategorias();
  }

  /** 🔹 Obtener lista de categorías */
  cargarCategorias(): void {
    this.cargando = true;
    this.categoriaService.getCategorias().subscribe({
      next: (data) => {
        console.log('Categorías recibidas:', data);
        this.categorias = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar categorías', err);
        this.cargando = false;
      }
    });
  }

  /** 🔹 Crear una nueva categoría */
  agregarCategoria(): void {
    if (!this.nuevaCategoria.nombre.trim()) {
      alert('⚠️ El nombre de la categoría es obligatorio.');
      return;
    }

    this.categoriaService.crearCategoria(this.nuevaCategoria).subscribe({
      next: () => {
        alert('✅ Categoría creada correctamente.');
        this.cargarCategorias();
        this.nuevaCategoria = { nombre: '', descripcion: '' };
      },
      error: (err) => {
        console.error('Error al crear categoría', err);
        alert('❌ Error al crear la categoría.');
      }
    });
  }

  /** 🔹 Eliminar una categoría */
  eliminarCategoria(id?: number): void {
    if (!id) return;
    if (!confirm('¿Deseas eliminar esta categoría?')) return;

    this.categoriaService.eliminarCategoria(id).subscribe({
      next: () => {
        alert('🗑️ Categoría eliminada correctamente.');
        this.cargarCategorias();
      },
      error: (err) => {
        console.error('Error al eliminar categoría', err);
        alert('❌ Error al eliminar la categoría.');
      }
    });
  }
}
