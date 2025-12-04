import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SistemaExpertoService } from '../../../services/sistema-experto.service';

@Component({
  selector: 'app-estadisticas-experto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './estadisticas-experto.component.html',
  styleUrls: ['./estadisticas-experto.component.css']
})
export class EstadisticasExpertoComponent implements OnInit {
  estadisticas: any = {};
  loading = true;
  error: string | null = null;
  reglas: any[] = [];

  constructor(private sistemaExpertoService: SistemaExpertoService) {}

  ngOnInit() {
    this.cargarEstadisticas();
  }

  cargarEstadisticas() {
    this.loading = true;
    this.error = null;

    this.sistemaExpertoService.getEstadisticas()
      .subscribe({
        next: (data) => {
          this.estadisticas = data || {};
          this.procesarReglas();
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error cargando estadísticas del sistema experto';
          this.loading = false;
          console.error(err);
        }
      });
  }

  procesarReglas() {
    const reglasData = this.estadisticas?.reglas_abastecimiento || {};
    this.reglas = [];

    try {
      this.reglas = Object.entries(reglasData)
        .map(([nombre, config]: [string, any]) => ({
          nombre: this.formatearNombre(nombre),
          nombreOriginal: nombre,
          config: config || {}
        }));
    } catch (error) {
      console.warn('Error procesando reglas:', error);
      // Reglas por defecto si hay error
      this.reglas = this.getReglasPorDefecto();
    }
  }

  getReglasPorDefecto() {
    return [
      {
        nombre: 'Alta Demanda',
        nombreOriginal: 'alta_demanda',
        config: { min_ventas: 50, dias_stock: 7, factor_seguridad: 1.5 }
      },
      {
        nombre: 'Media Demanda',
        nombreOriginal: 'media_demanda',
        config: { min_ventas: 20, dias_stock: 14, factor_seguridad: 1.2 }
      },
      {
        nombre: 'Baja Demanda',
        nombreOriginal: 'baja_demanda',
        config: { min_ventas: 5, dias_stock: 30, factor_seguridad: 1.0 }
      },
      {
        nombre: 'Crítico',
        nombreOriginal: 'critico',
        config: { min_ventas: 100, dias_stock: 3, factor_seguridad: 2.0 }
      }
    ];
  }

  formatearNombre(nombre: string): string {
    const nombres: { [key: string]: string } = {
      'alta_demanda': 'Alta Demanda',
      'media_demanda': 'Media Demanda',
      'baja_demanda': 'Baja Demanda',
      'critico': 'Crítico',
      'default': 'General'
    };
    return nombres[nombre] || nombre.replace(/_/g, ' ');
  }

  getClaseRegla(nombreFormateado: string): string {
    if (!nombreFormateado) return 'default';

    const nombre = nombreFormateado.toLowerCase();
    if (nombre.includes('alta') || nombre.includes('critico') || nombre.includes('urgente')) {
      return 'alta';
    } else if (nombre.includes('media') || nombre.includes('moderado')) {
      return 'media';
    } else if (nombre.includes('baja') || nombre.includes('normal')) {
      return 'baja';
    }
    return 'default';
  }

  getRecomendacionRegla(nombreFormateado: string): string {
    if (!nombreFormateado) return 'Revisar según necesidad';

    const nombre = nombreFormateado.toLowerCase();

    if (nombre.includes('alta') || nombre.includes('critico') || nombre.includes('urgente')) {
      return 'Aumentar inventario y monitorear diariamente';
    } else if (nombre.includes('media') || nombre.includes('moderado')) {
      return 'Mantener inventario y revisar semanalmente';
    } else if (nombre.includes('baja') || nombre.includes('normal')) {
      return 'Reducir inventario y revisar mensualmente';
    }

    return 'Revisar según necesidad';
  }

  getUmbrales() {
    return this.estadisticas?.umbrales_alertas || {
      vencimiento_proximo: 7,
      stock_minimo: 10,
      rotacion_baja: 0.3,
      sobrestock: 100
    };
  }

  getVersion() {
    return this.estadisticas?.version || '1.0.0';
  }

  getFechaActualizacion() {
    return this.estadisticas?.fecha_actualizacion || new Date().toISOString();
  }

  getTotalAlertasGeneradas(): number {
    return this.estadisticas?.total_alertas_generadas || 0;
  }

  getPorcentajeExito(): number {
    return this.estadisticas?.tasa_exito || 0;
  }
}
