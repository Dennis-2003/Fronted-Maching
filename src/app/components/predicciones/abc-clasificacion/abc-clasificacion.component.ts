import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrediccionService } from '../../../services/prediccion.service';

@Component({
  selector: 'app-abc-clasificacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './abc-clasificacion.component.html',
  styleUrls: ['./abc-clasificacion.component.css']
})
export class AbcClasificacionComponent implements OnInit {
  loading = true;
  error: string | null = null;

  // Variables para almacenar datos (según la estructura real del backend)
  fechaActualizacion: string = '';
  resumenABC: any = {
    distribucion_global: { A: 0, B: 0, C: 0 },
    porcentajes_global: { A: 0, B: 0, C: 0 },
    total_productos: 0,
    total_sedes: 0,
    sedes_detalle: {}
  };

  // Para los productos (necesitaríamos otro endpoint o cálculo)
  productosPorCategoria: any = {
    A: [] as any[],
    B: [] as any[],
    C: [] as any[]
  };

  constructor(private prediccionService: PrediccionService) {}

  ngOnInit() {
    this.cargarClasificacion();
  }

  cargarClasificacion() {
    this.loading = true;
    this.error = null;

    console.log('🔄 Cargando clasificación ABC...');

    this.prediccionService.getClasificacionABCGlobal()
      .subscribe({
        next: (data) => {
          console.log('✅ Datos recibidos del backend:', data);
          this.procesarDatosBackend(data);
          this.loading = false;

          // Opcional: Cargar productos detallados si hay un endpoint
          // this.cargarProductosDetallados();
        },
        error: (err) => {
          console.error('❌ Error cargando clasificación ABC:', err);
          this.error = 'No se pudieron cargar los datos de clasificación ABC';
          this.loading = false;
        }
      });
  }

  procesarDatosBackend(data: any) {
    console.log('📊 Procesando datos del backend...');

    if (!data) {
      console.warn('⚠️ Datos vacíos del backend');
      return;
    }

    // 1. Fecha de actualización
    this.fechaActualizacion = data.fecha_actualizacion || new Date().toISOString();

    // 2. Resumen ABC (según tu JSON real)
    if (data.resumen_abc_global) {
      this.resumenABC = {
        distribucion_global: data.resumen_abc_global.distribucion_global || { A: 0, B: 0, C: 0 },
        porcentajes_global: data.resumen_abc_global.porcentajes_global || { A: 0, B: 0, C: 0 },
        total_productos: data.resumen_abc_global.total_productos || 0,
        total_sedes: data.resumen_abc_global.total_sedes || 0,
        sedes_detalle: data.resumen_abc_global.sedes_detalle || {}
      };
    } else {
      // Estructura alternativa si no hay resumen_abc_global
      this.resumenABC = {
        distribucion_global: data.distribucion_global || { A: 0, B: 0, C: 0 },
        porcentajes_global: data.porcentajes_global || { A: 0, B: 0, C: 0 },
        total_productos: data.total_productos || 0,
        total_sedes: data.total_sedes || 0,
        sedes_detalle: data.sedes_detalle || {}
      };
    }

    console.log('✅ Datos procesados:');
    console.log('   Total productos:', this.resumenABC.total_productos);
    console.log('   Categoría A:', this.resumenABC.distribucion_global.A);
    console.log('   Categoría B:', this.resumenABC.distribucion_global.B);
    console.log('   Categoría C:', this.resumenABC.distribucion_global.C);
    console.log('   Sedes:', Object.keys(this.resumenABC.sedes_detalle).length);
  }

  // Métodos para el template - compatibles con tu estructura actual
  getTotalProductos(): number {
    return this.resumenABC.total_productos;
  }

  getTotalSedes(): number {
    return this.resumenABC.total_sedes;
  }

  // Métodos para cada categoría
  getCantidadCategoriaA(): number {
    return this.resumenABC.distribucion_global?.A || 0;
  }

  getCantidadCategoriaB(): number {
    return this.resumenABC.distribucion_global?.B || 0;
  }

  getCantidadCategoriaC(): number {
    return this.resumenABC.distribucion_global?.C || 0;
  }

  getPorcentajeCategoriaA(): number {
    const porcentaje = this.resumenABC.porcentajes_global?.A || 0;
    return parseFloat(porcentaje.toFixed(1));
  }

  getPorcentajeCategoriaB(): number {
    const porcentaje = this.resumenABC.porcentajes_global?.B || 0;
    return parseFloat(porcentaje.toFixed(1));
  }

  getPorcentajeCategoriaC(): number {
    const porcentaje = this.resumenABC.porcentajes_global?.C || 0;
    return parseFloat(porcentaje.toFixed(1));
  }

  // Métodos para sedes
  getSedesKeys(): string[] {
    return Object.keys(this.resumenABC.sedes_detalle || {});
  }

  getSedeNombre(sedeId: string): string {
    return this.resumenABC.sedes_detalle?.[sedeId]?.sede_nombre || `Sede ${sedeId}`;
  }

  getSedeDistribucion(sedeId: string, categoria: 'A' | 'B' | 'C'): number {
    return this.resumenABC.sedes_detalle?.[sedeId]?.distribucion?.[categoria] || 0;
  }

  getSedePorcentaje(sedeId: string, categoria: 'A' | 'B' | 'C'): number {
    const porcentaje = this.resumenABC.sedes_detalle?.[sedeId]?.porcentajes?.[categoria] || 0;
    return parseFloat(porcentaje.toFixed(1));
  }

  getFechaFormateada(): string {
    if (!this.fechaActualizacion) return 'N/A';
    try {
      const fecha = new Date(this.fechaActualizacion);
      return fecha.toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return this.fechaActualizacion;
    }
  }

  // Método para recargar
  recargar() {
    this.cargarClasificacion();
  }

  // Método temporal para ver datos en consola
  debugData() {
    console.log('=== DEBUG DATOS ===');
    console.log('Resumen ABC:', this.resumenABC);
    console.log('Fecha actualización:', this.fechaActualizacion);
    console.log('Total productos:', this.getTotalProductos());
    console.log('Total sedes:', this.getTotalSedes());
    console.log('Categoría A:', this.getCantidadCategoriaA(), '(', this.getPorcentajeCategoriaA(), '%)');
    console.log('Categoría B:', this.getCantidadCategoriaB(), '(', this.getPorcentajeCategoriaB(), '%)');
    console.log('Categoría C:', this.getCantidadCategoriaC(), '(', this.getPorcentajeCategoriaC(), '%)');
    console.log('Sedes:', this.getSedesKeys());
    console.log('===================');
  }
}
