import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SistemaExpertoService } from '../../../services/sistema-experto.service';

@Component({
  selector: 'app-alertas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alertas.component.html',
  styleUrls: ['./alertas.component.css']
})
export class AlertasComponent implements OnInit {
  // Datos principales
  data: any = null;
  todasLasAlertas: any[] = [];
  alertasFiltradas: any[] = [];
  loading = true;
  error: string | null = null;

  // Filtros
  filtroActivo: 'todas' | 'altas' | 'medias' | 'bajas' = 'todas';

  // Estadísticas
  totalAlertas = 0;
  alertasAltas = 0;
  alertasMedias = 0;
  alertasBajas = 0;
  alertasNoLeidas = 0;

  constructor(private sistemaExpertoService: SistemaExpertoService) {}

  ngOnInit() {
    this.cargarAlertas();
  }

  cargarAlertas() {
    this.loading = true;
    this.error = null;

    this.sistemaExpertoService.getAlertas()
      .subscribe({
        next: (response: any) => {
          console.log('✅ Respuesta de alertas:', response);
          this.data = response;
          this.procesarAlertas(response);
          this.loading = false;
        },
        error: (err: any) => {
          this.error = 'Error cargando alertas. Verifique la conexión.';
          this.loading = false;
          console.error('Error detallado:', err);
        }
      });
  }

  procesarAlertas(response: any) {
    this.todasLasAlertas = [];
    this.totalAlertas = 0;
    this.alertasAltas = 0;
    this.alertasMedias = 0;
    this.alertasBajas = 0;
    this.alertasNoLeidas = 0;

    if (response.recomendaciones && Array.isArray(response.recomendaciones)) {
      response.recomendaciones.forEach((recomendacion: any) => {
        if (recomendacion.alertas && Array.isArray(recomendacion.alertas)) {
          recomendacion.alertas.forEach((alerta: any) => {
            const alertaCompleta = {
              ...alerta,
              producto: recomendacion.nombre_producto,
              sede: recomendacion.sede_nombre,
              producto_id: recomendacion.producto_id,
              sede_id: recomendacion.sede_id,
              stock_actual: recomendacion.stock_actual,
              stock_minimo: recomendacion.stock_minimo,
              categoria_demanda: recomendacion.categoria_demanda,
              pedido_recomendado: recomendacion.pedido_recomendado,
              fecha_generacion: response.fecha_generacion,
              leida: false
            };

            this.todasLasAlertas.push(alertaCompleta);

            // Contar por severidad
            this.totalAlertas++;
            if (alerta.severidad === 'ALTA' || alerta.severidad === 'CRITICA') {
              this.alertasAltas++;
            } else if (alerta.severidad === 'MEDIA') {
              this.alertasMedias++;
            } else if (alerta.severidad === 'BAJA') {
              this.alertasBajas++;
            }

            // Contar no leídas
            if (!alertaCompleta.leida) {
              this.alertasNoLeidas++;
            }
          });
        }
      });
    }

    this.aplicarFiltros();
  }

  aplicarFiltros() {
    if (this.filtroActivo === 'todas') {
      this.alertasFiltradas = this.todasLasAlertas;
    } else {
      this.alertasFiltradas = this.todasLasAlertas.filter(alerta => {
        if (this.filtroActivo === 'altas') {
          return alerta.severidad === 'ALTA' || alerta.severidad === 'CRITICA';
        } else if (this.filtroActivo === 'medias') {
          return alerta.severidad === 'MEDIA';
        } else if (this.filtroActivo === 'bajas') {
          return alerta.severidad === 'BAJA';
        }
        return true;
      });
    }
  }

  // Métodos auxiliares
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

  getIconoTipo(tipo: string): string {
    const iconos: { [key: string]: string } = {
      'STOCK_CRITICO': 'fas fa-skull-crossbones',
      'STOCK_BAJO': 'fas fa-exclamation-triangle',
      'SOBRESTOCK': 'fas fa-warehouse',
      'BAJA_ROTACION': 'fas fa-exchange-alt',
      'VENIMIENTO_PROXIMO': 'fas fa-clock',
      'DATOS_LIMITADOS': 'fas fa-database'
    };
    return iconos[tipo] || 'fas fa-exclamation';
  }

  formatearTipo(tipo: string): string {
    return tipo ? tipo.replace(/_/g, ' ') : tipo;
  }

  formatearFecha(fecha: string): string {
    if (!fecha) return 'N/A';
    try {
      return new Date(fecha).toLocaleDateString('es-PE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Fecha inválida';
    }
  }

  // Métodos de interacción
  marcarComoLeida(alerta: any) {
    alerta.leida = true;
    this.alertasNoLeidas--;
    this.aplicarFiltros();
  }

  marcarTodasComoLeidas() {
    this.todasLasAlertas.forEach(alerta => {
      if (!alerta.leida) {
        alerta.leida = true;
      }
    });
    this.alertasNoLeidas = 0;
    this.aplicarFiltros();
  }

  cambiarFiltro(filtro: 'todas' | 'altas' | 'medias' | 'bajas') {
    this.filtroActivo = filtro;
    this.aplicarFiltros();
  }

  testAlertas() {
    this.loading = true;
    this.sistemaExpertoService.testAlertas()
      .subscribe({
        next: (response: any) => {
          console.log('✅ Test de alertas exitoso:', response);
          this.cargarAlertas(); // Recargar después del test
        },
        error: (err: any) => {
          this.error = 'Error probando alertas';
          this.loading = false;
          console.error('Error en test:', err);
        }
      });
  }

  // Métodos de acceso para el template
  getTotalAlertas(): number {
    return this.totalAlertas;
  }

  getVersionSistema(): string {
    return this.data?.estadisticas?.version || '1.0';
  }

  getDescripcionSistema(): string {
    return this.data?.estadisticas?.descripcion || 'Sistema de Alertas Inteligentes';
  }
}
