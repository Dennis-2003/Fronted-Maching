import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { ProductosComponent } from './components/productos/productos.component';
import { AlertasStockComponent } from './components/alertas/alertaStock.component';
import { CategoriasComponent} from './components/categorias/categorias.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { ProveedoresComponent } from './components/proveedores/proveedores.component';
import { ReporteComponent } from './components/reportes/reportes.component';
import { StockComponent } from './components/stock/stock.component';
import { UsuariosComponent } from './components/usuarios/usuarios.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },

  // 🔹 Rutas del Dashboard
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'productos', component: ProductosComponent },
      { path: 'alertas', component: AlertasStockComponent },
      { path: 'categorias', component: CategoriasComponent },
      { path: 'clientes', component: ClientesComponent },
      { path: 'proveedores', component: ProveedoresComponent },
      { path: 'reportes', component: ReporteComponent },
      { path: 'stock', component: StockComponent },
      { path: 'usuarios', component: UsuariosComponent },
      { path: '', redirectTo: 'productos', pathMatch: 'full' } // ruta por defecto dentro del dashboard
    ]
  },

  { path: '**', redirectTo: 'home' }
];