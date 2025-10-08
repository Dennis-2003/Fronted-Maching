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
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // cuando entras a `/` redirige a `/home`
  { path: 'home', component: HomeComponent },          // ruta para el Home
  { path: 'login', component: LoginComponent },        // ruta para Login
  { path: 'productos', component: ProductosComponent }, // ruta para Productos
  { path: 'alertas', component: AlertasStockComponent }, // ruta para Alertas
  { path: 'categorias', component: CategoriasComponent }, // ruta para Categorías
  { path: 'clientes', component: ClientesComponent },     // ruta para Clientes
  { path: 'proveedores', component: ProveedoresComponent }, // ruta para Proveedores
  { path: 'reportes', component: ReporteComponent },       // ruta para Reportes
  { path: 'stock', component: StockComponent },           // ruta para Stock
  { path: 'usuarios', component: UsuariosComponent },       // ruta para Usuarios
  { path: '**', redirectTo: 'home' }                     // rutas no válidas → Home
];
