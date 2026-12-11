import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { switchMap, take } from 'rxjs';

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  
  const store = inject(Store);
  return store.select('loginApp').pipe(
    take(1), // Por si el token cambia
    // provideHttpClient requiere switchMap en vez de map para emitir los valores del observable
    switchMap((loginResponse) => {
      // Si el token existe se intercepta la petición y se incluye en la cabecera
      if (loginResponse.response.token) {
        if (req.body instanceof FormData) {
          // Si se manda una imagen al backend, no se manda en formato JSON
          req = req.clone({
            setHeaders: {
              Authorization: `Bearer ${loginResponse.response.token}`,
            },
          }); 
        } else {
            req = req.clone({
            setHeaders: {
              'Content-Type': 'application/json; charset=utf-8',
              Accept: 'application/json',
              Authorization: `Bearer ${loginResponse.response.token}`,
            },
          }); 
        }
      }
    // Continúa con la petición
    return next(req);
   }));
}
