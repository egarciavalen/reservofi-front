import { inject, } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateFn, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';
import { UsuarioService } from '../../usuario/services/usuario-service';
import { firstValueFrom, map } from 'rxjs';
import { Store } from '@ngrx/store';


export const adminGuard: CanActivateFn = (route: ActivatedRouteSnapshot, RouterStateSnapshot) => {

  // Inyección de dependencias
  const usuarioService = inject(UsuarioService);
  const router = inject(Router);
  const store = inject(Store);

  return store.select('loginApp').pipe(
    map((loginResponse) => {
      const idUsuario = loginResponse.response.idUsuario;
      const token = loginResponse.response.token;

      if (!token || !idUsuario) {
        // Si no se detecta token, redirecciona a /home y finaliza
        router.navigate(['/home']);
        return false;
        }


      // TODO: REVISAR
      const isAdmin = true;
      // Comprobación del rol administrador
      // const isAdmin = await firstValueFrom(usuarioService.checkAdmin(idUsuario));

      if (isAdmin) {
        return true;
      } else {
        // Si el usuario NO es administrador, redirecciona a /home y finaliza
        router.navigate(['/home']);
        return false;    
      }
  }));
};