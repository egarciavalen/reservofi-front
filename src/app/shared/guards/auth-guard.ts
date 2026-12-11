import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateFn, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs';


export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, RouterStateSnapshot) => {
  // Inyección de dependencias
  const router = inject(Router);
  const store = inject(Store);

  return store.select('loginApp').pipe(
    map((loginResponse) => {
      const access_token = loginResponse.response.token;
      if (access_token) {
        return true;
      } else {
        router.navigate(['/login']);
        return false; 
      }}));
};
