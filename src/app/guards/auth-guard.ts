import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/AuthService';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {

    const expectedRole = route.data['rol'] as 'ADMIN' | 'USER';

    const usuario = this.authService.getUsuario();

    if (!usuario) {
      // No está logueado
      return this.router.createUrlTree(['/login']);
    }

    if (expectedRole && usuario.rol !== expectedRole) {
      // No tiene el rol requerido
      return this.router.createUrlTree(['/login']);
    }

    return true; // Permite acceso
  }
}
