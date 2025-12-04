import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PrediccionService } from '../../../services/prediccion.service';

@Component({
  selector: 'app-prediccion-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './predicciones-dashboard.component.html',
  styleUrls: ['./predicciones-dashboard.component.css']
})
export class PrediccionDashboardComponent implements OnInit {
  datos: any;
  loading = true;
  error: string | null = null;
  diasSeleccionados = 7;
  saludBackend: any = null;

  // Propiedades para calcular ABC
  clasificacionCalculada = {
    A: [] as any[],
    B: [] as any[],
    C: [] as any[]
  };

  constructor(private prediccionService: PrediccionService) {}

  ngOnInit() {
    this.verificarSalud();
    this.cargarPredicciones();
  }

  verificarSalud() {
    this.prediccionService.checkHealth().subscribe({
      next: (health) => {
        this.saludBackend = health;
      },
      error: () => {
        this.saludBackend = { status: 'DOWN', message: 'No conectado' };
      }
    });
  }

  cargarPredicciones() {
    this.loading = true;
    this.error = null;

    this.prediccionService.getPrediccionesCompletas(this.diasSeleccionados)
      .subscribe({
        next: (data) => {
          console.log('Datos recibidos del backend:', data); // Para depuración
          this.datos = data;

          // Calcular clasificación ABC si no viene del backend
          this.calcularClasificacionABC();

          this.loading = false;
        },
        error: (err) => {
          this.error = err.message || 'Error cargando predicciones';
          this.loading = false;
        }
      });
  }

  cambiarDias(dias: number) {
    this.diasSeleccionados = dias;
    this.cargarPredicciones();
  }

  // Calcular clasificación ABC si no viene del backend
  calcularClasificacionABC() {
    // Reiniciar la clasificación calculada
    this.clasificacionCalculada = { A: [], B: [], C: [] };

    // Verificar si el backend ya proporciona la clasificación
    let tieneClasificacionBackend = false;

    if (this.datos?.sedes) {
      for (const sede of this.datos.sedes) {
        if (sede.clasificacion_abc) {
          tieneClasificacionBackend = true;
          break;
        }
      }
    }

    // Si el backend ya tiene clasificación, usarla
    if (tieneClasificacionBackend) {
      console.log('Usando clasificación ABC del backend');
      return;
    }

    // Si no, calcularla nosotros
    console.log('Calculando clasificación ABC en frontend');

    // Obtener todos los productos de todas las sedes
    const todosProductos: any[] = [];

    if (this.datos?.sedes) {
      for (const sede of this.datos.sedes) {
        if (sede.productos && Array.isArray(sede.productos)) {
          // Agregar información de sede a cada producto
          const productosConSede = sede.productos.map((producto: any) => ({
            ...producto,
            sede_nombre: sede.sede_nombre,
            sede_id: sede.sede_id
          }));
          todosProductos.push(...productosConSede);
        }
      }
    }

    // Ordenar por ganancia descendente
    const productosOrdenados = [...todosProductos]
      .sort((a, b) => (b.ganancia_estimada || 0) - (a.ganancia_estimada || 0));

    const totalGanancia = productosOrdenados.reduce((sum, p) => sum + (p.ganancia_estimada || 0), 0);

    // Si no hay ganancia, todos van a categoría C
    if (totalGanancia === 0) {
      this.clasificacionCalculada.C = productosOrdenados;
      return;
    }

    let acumulado = 0;

    productosOrdenados.forEach(producto => {
      const porcentaje = ((producto.ganancia_estimada || 0) / totalGanancia) * 100;
      acumulado += porcentaje;

      if (acumulado <= 80) {
        this.clasificacionCalculada.A.push(producto);
      } else if (acumulado <= 95) {
        this.clasificacionCalculada.B.push(producto);
      } else {
        this.clasificacionCalculada.C.push(producto);
      }
    });

    console.log('Clasificación calculada:', this.clasificacionCalculada);
  }

  // Helpers mejorados
  getPrecision(): number {
    const precision = (this.datos?.evaluacion_desempeno?.precision_general || 0) * 100;
    return parseFloat(precision.toFixed(1)); // Redondear a 1 decimal
  }

  getTotalProductos(): number {
    return this.datos?.evaluacion_desempeno?.total_productos || 0;
  }

  getTotalSedes(): number {
    return this.datos?.evaluacion_desempeno?.sedes_evaluadas || 0;
  }

  getGananciaTotal(): number {
    if (!this.datos?.sedes) return 0;
    const total = this.datos.sedes.reduce((sum: number, sede: any) =>
      sum + (sede.ganancia_total || 0), 0);
    return Math.round(total); // Redondear al número entero más cercano
  }

  // Método mejorado para obtener productos ABC
  getProductosABC(categoria: 'A' | 'B' | 'C'): any[] {
    let productos: any[] = [];

    if (this.datos?.sedes) {
      for (const sede of this.datos.sedes) {
        // Buscar en diferentes posibles nombres de propiedad
        const clasificacion = sede.clasificacion_abc || sede.abc_clasificacion || sede.clasificacion;
        if (clasificacion?.[categoria]) {
          const productosConSede = clasificacion[categoria].map((producto: any) => ({
            ...producto,
            sede_nombre: sede.sede_nombre,
            sede_id: sede.sede_id
          }));
          productos = [...productos, ...productosConSede];
        }
      }
    }

    // Si no hay productos de backend, usar los calculados
    if (productos.length === 0 && this.clasificacionCalculada[categoria].length > 0) {
      productos = this.clasificacionCalculada[categoria];
    }

    return productos;
  }

  // Método para obtener cantidad de productos por categoría
  getCantidadProductosABC(categoria: 'A' | 'B' | 'C'): number {
    return this.getProductosABC(categoria).length;
  }

  // Método para obtener porcentaje por categoría
  getPorcentajeABC(categoria: 'A' | 'B' | 'C'): number {
    const total = this.getTotalProductos();
    if (total === 0) return 0;
    const porcentaje = (this.getCantidadProductosABC(categoria) / total) * 100;
    return parseFloat(porcentaje.toFixed(1)); // Redondear a 1 decimal
  }

  // Método para obtener top productos de categoría A (limitado)
  getTopProductosA(limite: number = 4): any[] {
    return this.getProductosABC('A').slice(0, limite);
  }

  // Método para depurar (puedes removerlo en producción)
  mostrarDatosDepuracion() {
    console.log('=== DATOS PARA DEPURACIÓN ===');
    console.log('Datos completos:', this.datos);

    if (this.datos?.sedes) {
      this.datos.sedes.forEach((sede: any, index: number) => {
        console.log(`Sede ${index + 1}: ${sede.sede_nombre}`);
        console.log('  Productos:', sede.productos?.length || 0);
        console.log('  Clasificación ABC:', sede.clasificacion_abc);
        console.log('  Ganancia total:', sede.ganancia_total);
      });
    }

    console.log('Clasificación calculada:', this.clasificacionCalculada);
    console.log('Total productos ABC - A:', this.getCantidadProductosABC('A'));
    console.log('Total productos ABC - B:', this.getCantidadProductosABC('B'));
    console.log('Total productos ABC - C:', this.getCantidadProductosABC('C'));
    console.log('=============================');
  }
}
