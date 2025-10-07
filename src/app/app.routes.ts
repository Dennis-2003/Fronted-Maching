import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { ProductosComponent } from './components/productos/productos.component';
import { AlertaStock } from './services/alertastockService';
import { alertastockComponent } from './components/alertas/alertaStock.component';
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // cuando entras a `/` redirige a `/home`
  { path: 'home', component: HomeComponent },          // ruta para el Home
  { path: 'login', component: LoginComponent },        // ruta para Login
  { path: 'productos', component: ProductosComponent }, // ruta para Productos
  { path: 'alertas', component: alertastockComponent },          // ruta para Alertas
  { path: '**', redirectTo: 'home' }                     // rutas no válidas → Home
];
