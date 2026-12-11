import { inject, } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateFn, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';
import { map } from 'rxjs';
import { Store } from '@ngrx/store';


export const adminGuard: CanActivateFn = (route: ActivatedRouteSnapshot, RouterStateSnapshot) => {

  // Inyección de dependencias
  const router = inject(Router);
  const store = inject(Store);

  return store.select('loginApp').pipe(
    map((loginResponse) => {
      const idUsuario = loginResponse.response.idUsuario;
      const token = loginResponse.response.token;
      const isAdmin = loginResponse.response.isAdmin;

      if (!token || !idUsuario) {
        // Si no se detecta token, redirecciona a /home y finaliza
        router.navigate(['/home']);
        return false;
        }

      if (isAdmin) {
        return true;
      } else {
        // Si el usuario NO es administrador, redirecciona a /home y finaliza
        router.navigate(['/home']);
        return false;    
      }
  }));
};