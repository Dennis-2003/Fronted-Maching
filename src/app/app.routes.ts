import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // cuando entras a `/` redirige a `/home`
  { path: 'home', component: HomeComponent },          // ruta para el Home
  { path: 'login', component: LoginComponent },        // ruta para Login
  { path: '**', redirectTo: 'home' }                   // rutas no válidas → Home
];
