import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PrediccionService } from '../../../services/prediccion.service';

// Define interfaces for better type safety
interface ProductoPrediccion {
  nombre_producto: string;
  ganancia_estimada: number;
  producto_id: string | number;
  ventas_pasadas: number;
  proyeccion_total: number;
  porcentaje_crecimiento: number;
  nivel_confianza?: string;
  riesgo?: string;
  prediccion?: number;
}

interface DiaPrediccion {
  dia: string;
  prediccion: number;
  tendencia?: string;
}

interface Recomendacion {
  nombre_producto: string;
  categoria_demanda: string;
  stock_actual: number;
  pedido_recomendado: number;
  prioridad: number;
}

interface MetricasModelo {
  tipo_modelo: string;
  r2_score: number;
  mae: number;
  mape: number;
  overfitting_risk: string;
  estabilidad_cv: string;
  muestras_entrenamiento: number;
  muestras_prueba: number;
  porcentaje_entrenamiento: number;
  porcentaje_prueba: number;
}

interface DatosProducto {
  producto: ProductoPrediccion;
  predicciones_dias?: DiaPrediccion[];
  productos_top?: ProductoPrediccion[];
  productos_riesgo?: ProductoPrediccion[];
  recomendaciones?: Recomendacion[];
  metricas_modelo?: MetricasModelo;
  score_confianza?: number;
  rotacion_diaria?: number;
  prediccion_minima?: number;
  prediccion_maxima?: number;
  // Add direct properties for backward compatibility
  nombre_producto?: string;
  proyeccion_total?: number;
  ventas_pasadas?: number;
  ganancia_estimada?: number;
  porcentaje_crecimiento?: number;
  nivel_confianza?: string;
  producto_id?: string | number;
}

interface ClasificacionABC {
  A?: ProductoPrediccion[];
  B?: ProductoPrediccion[];
  C?: ProductoPrediccion[];
}

interface SedeInfo {
  sede_nombre: string;
  sede_id: number;
  ganancia_total: number;
  productos: ProductoPrediccion[];
  clasificacion_abc?: ClasificacionABC;
}

interface DatosSede {
  sede?: SedeInfo;
  recomendaciones_sede?: Recomendacion[];
}

@Component({
    selector: 'app-prediction-detalle',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './predicciones-detalle.component.html',
    styleUrls: ['./predicciones-detalle.component.css']
})
export class PrediccionDetalleComponent implements OnInit {
  tipo: 'producto' | 'sede' = 'producto';
  id: number = 0;
  datos: DatosProducto | DatosSede | null = null;
  loading = true;
  error: string | null = null;

  // Objeto por defecto para metricasModelo
  private defaultMetricasModelo: MetricasModelo = {
    tipo_modelo: 'N/A',
    r2_score: 0,
    mae: 0,
    mape: 0,
    overfitting_risk: 'DESCONOCIDO',
    estabilidad_cv: 'N/A',
    muestras_entrenamiento: 0,
    muestras_prueba: 0,
    porcentaje_entrenamiento: 0,
    porcentaje_prueba: 0
  };

  constructor(
    private route: ActivatedRoute,
    private prediccionService: PrediccionService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['productoId']) {
        this.tipo = 'producto';
        this.id = +params['productoId'];
        this.cargarProducto();
      } else if (params['sedeId']) {
        this.tipo = 'sede';
        this.id = +params['sedeId'];
        this.cargarSede();
      }
    });
  }

  cargarProducto() {
    this.loading = true;
    this.prediccionService.getPrediccionProducto(this.id)
      .subscribe({
        next: (data) => {
          this.datos = data as DatosProducto;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error cargando producto';
          this.loading = false;
        }
      });
  }

  recargar() {
    if (this.tipo === 'producto') {
      this.cargarProducto();
    } else {
      this.cargarSede();
    }
  }

  getClaseConfianza(nivel: string | undefined): string {
    if (!nivel) return 'medio';

    if (nivel.includes('ALTO') || nivel.includes('MUY ALTO')) {
      return 'alto';
    } else if (nivel.includes('MEDIO')) {
      return 'medio';
    } else {
      return 'bajo';
    }
  }

  getClaseRiesgo(riesgo: string | undefined): string {
    if (!riesgo) return 'medio';

    if (riesgo.includes('ALTO')) {
      return 'bajo'; // Rojo para alto riesgo
    } else if (riesgo.includes('MEDIO')) {
      return 'medio'; // Amarillo para medio riesgo
    } else if (riesgo.includes('BAJO')) {
      return 'alto'; // Verde para bajo riesgo
    } else {
      return 'medio';
    }
  }

  getTendencia(dia: DiaPrediccion): string {
    const prediccion = dia.prediccion || 0;
    if (prediccion > 20) return 'subiendo';
    if (prediccion < 10) return 'bajando';
    return 'estable';
  }

  getIconoTendencia(dia: DiaPrediccion): string {
    const tendencia = this.getTendencia(dia);
    switch (tendencia) {
      case 'subiendo': return 'fas fa-arrow-up';
      case 'bajando': return 'fas fa-arrow-down';
      default: return 'fas fa-minus';
    }
  }

  // Helper methods to safely access datos properties
  get producto(): ProductoPrediccion | null {
    if (this.tipo === 'producto' && this.datos && 'producto' in this.datos) {
      return (this.datos as DatosProducto).producto;
    }
    return null;
  }

  get productosTop(): ProductoPrediccion[] {
    if (this.tipo === 'producto' && this.datos && 'productos_top' in this.datos) {
      return (this.datos as DatosProducto).productos_top || [];
    }
    return [];
  }

  get productosRiesgo(): ProductoPrediccion[] {
    if (this.tipo === 'producto' && this.datos && 'productos_riesgo' in this.datos) {
      return (this.datos as DatosProducto).productos_riesgo || [];
    }
    return [];
  }

  get recomendaciones(): Recomendacion[] {
    if (this.tipo === 'producto' && this.datos && 'recomendaciones' in this.datos) {
      return (this.datos as DatosProducto).recomendaciones || [];
    }
    return [];
  }

  get prediccionesDias(): DiaPrediccion[] {
    if (this.tipo === 'producto' && this.datos && 'predicciones_dias' in this.datos) {
      return (this.datos as DatosProducto).predicciones_dias || [];
    }
    return [];
  }

  get metricasModelo(): MetricasModelo | null {
    if (this.tipo === 'producto' && this.datos && 'metricas_modelo' in this.datos) {
      return (this.datos as DatosProducto).metricas_modelo || null;
    }
    return null;
  }

  // NUEVO GETTER: Siempre devuelve un MetricasModelo válido (nunca null/undefined)
  get metricasModeloSafe(): MetricasModelo {
    const metricas = this.metricasModelo;
    return metricas || this.defaultMetricasModelo;
  }

  get datosProducto(): DatosProducto | null {
    if (this.tipo === 'producto' && this.datos) {
      return this.datos as DatosProducto;
    }
    return null;
  }

  get datosSede(): DatosSede | null {
    if (this.tipo === 'sede' && this.datos) {
      return this.datos as DatosSede;
    }
    return null;
  }

  // Nuevo getter para acceso seguro a sede info
  get sedeInfo(): SedeInfo | null {
    if (this.tipo === 'sede' && this.datosSede?.sede) {
      return this.datosSede.sede;
    }
    return null;
  }

  // Nuevo getter para recomendaciones de sede
  get recomendacionesSede(): Recomendacion[] {
    if (this.tipo === 'sede' && this.datosSede?.recomendaciones_sede) {
      return this.datosSede.recomendaciones_sede;
    }
    return [];
  }

  cargarSede() {
    this.loading = true;
    this.prediccionService.getPrediccionesSede(this.id)
      .subscribe({
        next: (data) => {
          this.datos = data as DatosSede;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error cargando sede';
          this.loading = false;
        }
      });
  }
  // Agrega este getter adicional para producto
  get productoSafe(): ProductoPrediccion {
    if (this.producto) {
      return this.producto;
    }
    // Devuelve un objeto por defecto
    return {
      nombre_producto: 'Producto',
      ganancia_estimada: 0,
      producto_id: 0,
      ventas_pasadas: 0,
      proyeccion_total: 0,
      porcentaje_crecimiento: 0,
      nivel_confianza: 'MEDIO'
    };
  }

  // Agrega este getter adicional para sedeInfo
  get sedeInfoSafe(): SedeInfo {
    if (this.sedeInfo) {
      return this.sedeInfo;
    }
    // Devuelve un objeto por defecto
    return {
      sede_nombre: 'Sede ' + this.id,
      sede_id: this.id,
      ganancia_total: 0,
      productos: []
    };
  }
}
