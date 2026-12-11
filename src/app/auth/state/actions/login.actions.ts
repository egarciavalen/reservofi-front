import { createAction, props } from '@ngrx/store';

// Action: herramienta para la modificación del storage
// Se manda junto con el estado viejo al reducer para generar el estado nuevo

export const login = createAction(
  'Login',
  props<{ correoCorporativo: string; contrasenia: string }>(),
);
export const loginSuccess = createAction(
  'Login success',
  props<{ idUsuario: string; token: string, isAdmin: boolean }>(),
);
export const loginError = createAction(
  'Login error',
  props<{ errorResponse: any }>(),
);

export const logout = createAction('Logout');
