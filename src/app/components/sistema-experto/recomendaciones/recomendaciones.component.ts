import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { SistemaExpertoService } from '../../../services/sistema-experto.service';

@Component({
  selector: 'app-recomendaciones',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './recomendaciones.component.html',
  styleUrls: ['./recomendaciones.component.css']
})
export class RecomendacionesComponent implements OnInit {
  // Datos principales
  data: any = null;
  recomendaciones: any[] = [];
  loading = true;
  error: string | null = null;

  // Estadísticas
  alertasTotales = 0;
  alertasAltas = 0;
  alertasMedias = 0;
  alertasBajas = 0;
  sede_filtrada = '';

  constructor(private sistemaExpertoService: SistemaExpertoService) {}

  ngOnInit() {
    this.cargarRecomendaciones();
  }

  cargarRecomendaciones() {
    this.loading = true;
    this.error = null;

    this.sistemaExpertoService.getRecomendaciones()
      .subscribe({
        next: (response: any) => {
          console.log('✅ Respuesta completa:', response);
          this.data = response;
          this.recomendaciones = response.recomendaciones || [];
          this.sede_filtrada = response.sede_filtrada || 'Todas';

          // Calcular estadísticas
          this.calcularEstadisticas();

          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error cargando recomendaciones. Verifique la conexión.';
          this.loading = false;
          console.error('Error detallado:', err);
        }
      });
  }

  calcularEstadisticas() {
    this.alertasTotales = 0;
    this.alertasAltas = 0;
    this.alertasMedias = 0;
    this.alertasBajas = 0;

    this.recomendaciones.forEach((recomendacion: any) => {
      if (recomendacion.alertas && Array.isArray(recomendacion.alertas)) {
        recomendacion.alertas.forEach((alerta: any) => {
          this.alertasTotales++;

          if (alerta.severidad === 'ALTA' || alerta.severidad === 'CRITICA') {
            this.alertasAltas++;
          } else if (alerta.severidad === 'MEDIA') {
            this.alertasMedias++;
          } else if (alerta.severidad === 'BAJA') {
            this.alertasBajas++;
          }
        });
      }
    });
  }

  // Métodos auxiliares para el template
  getColorSeveridad(severidad: string): string {
    switch (severidad) {
      case 'ALTA':
      case 'CRITICA':
        return 'bg-red-100 text-red-800 border border-red-200';
      case 'MEDIA':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'BAJA':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  }

  getIconoSeveridad(severidad: string): string {
    switch (severidad) {
      case 'ALTA':
      case 'CRITICA':
        return '🔴';
      case 'MEDIA':
        return '🟡';
      case 'BAJA':
        return '🔵';
      default:
        return '⚪';
    }
  }

  getColorCategoriaDemanda(categoria: string): string {
    switch (categoria) {
      case 'ALTA_DEMANDA':
        return 'bg-red-50 text-red-700 border border-red-200';
      case 'MEDIA_DEMANDA':
        return 'bg-yellow-50 text-yellow-700 border border-yellow-200';
      case 'BAJA_DEMANDA':
        return 'bg-green-50 text-green-700 border border-green-200';
      default:
        return 'bg-gray-50 text-gray-700 border border-gray-200';
    }
  }

  getColorStock(stockActual: number, stockMinimo: number): string {
    if (stockActual <= stockMinimo) {
      return 'bg-red-100 text-red-800';
    } else if (stockActual <= stockMinimo * 2) {
      return 'bg-yellow-100 text-yellow-800';
    } else {
      return 'bg-green-100 text-green-800';
    }
  }

  getTextoStock(stockActual: number, stockMinimo: number): string {
    if (stockActual <= stockMinimo) {
      return 'CRÍTICO';
    } else if (stockActual <= stockMinimo * 2) {
      return 'BAJO';
    } else {
      return 'OK';
    }
  }

  // Métodos de acceso para el template
  getTotalRecomendaciones(): number {
    return this.data?.total_recomendaciones || 0;
  }

  getVersionSistema(): string {
    return this.data?.estadisticas?.version || '1.0';
  }

  getDescripcionSistema(): string {
    return this.data?.estadisticas?.descripcion || 'Sistema Experto de Inventario';
  }

  getFechaActualizacion(): string {
    return this.formatearFecha(this.data?.fecha_generacion || '');
  }

  formatearFecha(fecha: string): string {
    if (!fecha) return 'N/A';
    return new Date(fecha).toLocaleDateString('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
