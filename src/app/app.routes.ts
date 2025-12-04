import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProductosComponent } from './components/productos/productos.component';
import { AlertasStockComponent } from './components/alertas/alertaStock.component';
import { CategoriasComponent } from './components/categorias/categorias.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { ProveedoresComponent } from './components/proveedores/proveedores.component';
import { ReporteComponent } from './components/reportes/reportes.component';
import { StockComponent } from './components/stock/stock-actual.component';
import { UsuariosComponent } from './components/usuarios/usuarios.component';
import { BienvenidaComponent } from './pages/bienvenida/bienvenida.component';
import { VentasComponent } from './components/ventas/ventas.component';
import { SedeComponent } from './components/sede/sede.component';
import { HistorialVentasComponent } from './components/historial-ventas/historial.component';
import { PrediccionDashboardComponent } from './components/predicciones/predicciones-dashboard/predicciones-dashboard.component';
import { AbcClasificacionComponent } from './components/predicciones/abc-clasificacion/abc-clasificacion.component';
import { PrediccionDetalleComponent } from './components/predicciones/predicciones-detalle/predicciones-detalle.component';

export const routes: Routes = [
  // Pantalla inicial
  { path: '', redirectTo: 'bienvenida', pathMatch: 'full' },
  { path: 'bienvenida', component: BienvenidaComponent },

  // Login
  { path: 'login', component: LoginComponent },

  // Dashboard con menú lateral
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: '', redirectTo: 'productos', pathMatch: 'full' },
      { path: 'productos', component: ProductosComponent },
      { path: 'alertas', component: AlertasStockComponent },
      { path: 'categorias', component: CategoriasComponent },
      { path: 'clientes', component: ClientesComponent },
      { path: 'proveedores', component: ProveedoresComponent },
      { path: 'reportes', component: ReporteComponent },
      { path: 'stock', component: StockComponent },
      { path: 'usuarios', component: UsuariosComponent },
      { path: 'ventas', component: VentasComponent },
      { path: 'sede', component: SedeComponent },
      { path: 'historial', component: HistorialVentasComponent },

      // Rutas de predicciones
      {
        path: 'predicciones',
        component: PrediccionDashboardComponent,
        data: { title: 'Dashboard de Predicciones' }
      },
      {
        path: 'predicciones/abc',
        component: AbcClasificacionComponent,
        data: { title: 'Clasificación ABC' }
      },
      {
        path: 'predicciones/producto/:productoId',
        component: PrediccionDetalleComponent,
        data: { title: 'Detalle de Producto' }
      },
      {
        path: 'predicciones/sede/:sedeId',
        component: PrediccionDetalleComponent,
        data: { title: 'Predicciones por Sede' }
      },

      // ✅ SISTEMA EXPERTO DENTRO DEL DASHBOARD (igual que predicciones)
      {
        path: 'sistema-experto',
        loadChildren: () => import('./model/sistema-experto.module')
          .then(m => m.SistemaExpertoModule)
      },
    ],
  },

  // Ruta por defecto si no existe
  { path: '**', redirectTo: 'login' }
];
