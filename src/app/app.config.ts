import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './shared/interceptor/auth.interceptor';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideStore } from '@ngrx/store';

import { appReducers } from './app.reducer';
import { environment } from '../environments/environment';
import { provideEffects } from '@ngrx/effects';
import { EffectsList } from './auth/state/effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Configuración de rutas
    provideRouter(routes),
    // Manejo de intercaptores
    provideHttpClient(withInterceptors([authInterceptor])),
    // Gestión de calendarios con Angular Material
    provideNativeDateAdapter(),
    // Gestión de gráficos
    provideCharts(withDefaultRegisterables()),
    // Configuraciones asociadas a Redux
    provideStore(appReducers),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: environment.production,
    }),
    provideEffects(EffectsList)
  ]
};
