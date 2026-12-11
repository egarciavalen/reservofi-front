import { Action, createReducer, on } from '@ngrx/store';
import { LoginRequestDTO } from '../../models/login-request.dto';
import { LoginResponseDTO } from '../../models/login-response.dto';
import { login, loginError, loginSuccess, logout } from '../actions';

// El reducer recibe una acción y el estado anterior; devuelve un nuevo estado tras aplicar los cambios

// Interfaz que representa el estado relacionado con el login
export interface LoginState {
  request: LoginRequestDTO;
  response: LoginResponseDTO;
  loading: boolean;
  loaded: boolean;
  error: any;
}

// Estado base relacionado con el login
export const loginState: LoginState = {
  request: new LoginRequestDTO('', ''),
  response: new LoginResponseDTO('', '', false),
  loading: false,
  loaded: false,
  error: null,
};

const _loginReducer = createReducer(

  // Estado inicial
  loginState,

  // Operación de login -> guarda el correo corporativo y la contraseña
  on(login, (state, { correoCorporativo, contrasenia }) => ({
    ...state,
    request: {
      correoCorporativo: correoCorporativo,
      contrasenia: contrasenia,
    },
    loading: true,
  })),

  // Login con éxito -> guarda el id del usuario y el token
  on(loginSuccess, (state, { idUsuario, token, isAdmin }) => ({
    ...state,
    loading: false,
    loaded: true,
    error: null,
    response: {
      idUsuario: idUsuario,
      token: token,
      isAdmin: isAdmin
    },
  })),

  // Login con error -> guarda el error producido
  on(loginError, (state, { errorResponse }) => ({
    ...state,
    loading: false,
    loaded: false,
    error: {
      url: errorResponse.url,
      status: errorResponse.status,
      message: errorResponse.message,
    },
  })),

  // Logout -> "limpia" el estado
  on(logout, (state) => ({
    ...state,
    loading: false,
    loaded: false,
    error: null,
    request: {
      correoCorporativo: '',
      contrasenia: '',
    },
    response: {
      idUsuario: '',
      token: '',
      isAdmin: false
    },
  })),
);

export function loginReducer(state: LoginState | undefined, action: Action) {
  return _loginReducer(state, action);
}
