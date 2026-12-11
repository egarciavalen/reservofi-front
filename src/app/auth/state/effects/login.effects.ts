import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, catchError, switchMap, finalize } from 'rxjs/operators';
import * as Action from '../actions';
import { firstValueFrom, of } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { LoginRequestDTO } from '../../models/login-request.dto';
import { MatDialog } from '@angular/material/dialog';
import { MessageDialog } from '../../../shared/components/dialogs/message-dialog/message-dialog';
import { Header } from '../../../shared/components/header/header';
import { UsuarioService } from '../../../usuario/services/usuario-service';

// Los effects escuchan acciones disparadas por el store y se comunican con peticiones http 

@Injectable()
export class LoginEffects {

  // Inyección de los servicios asociados
  private actions$ = inject(Actions);
  private authsService = inject(AuthService);
  private router = inject(Router);
  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);
  private readonly usuarioService = inject(UsuarioService);

  constructor() {}


  // Al ser una petición http, se crea un effect asociado al login
  // La idea es que se llame a un reducer en determinados puntos en función de la acción y respuesta obtenida
  loginEffect$ = createEffect(() =>

    this.actions$.pipe(

      // Si se recibe una petición login
      ofType(Action.login),

      // Se cancelan peticiones anteriores (switchMap)
      switchMap(({ correoCorporativo, contrasenia }) => { 

        // Se reciben como entrada el correo corporativo y la contraseña
        // Se hace la petición http y se evalúa el resultado

        let isLoginOK: boolean = false;
        let idUsuarioResponse: string | null = null;
        let errorResponse: any;

        // Se llama al backend para la petición http
        return this.authsService.login(new LoginRequestDTO(correoCorporativo, contrasenia)).pipe(
          
          map((responseHttp) => {
            // Si todo fue correcto, se llama a la acción loginSuccess con las credenciales,
            // lo que provocará que se ejecute el reducer asociado

            isLoginOK = true;
            idUsuarioResponse = responseHttp.idUsuario;

            return Action.loginSuccess({
              idUsuario: responseHttp.idUsuario,
              token: responseHttp.token,
            });
          }),

          catchError((err) => {

            // Si ocurrió un error, se registra en el estado (loginError) y se marca la variable
            // para posteriormente mostrar el error por pantalla

            isLoginOK = false;
            errorResponse = err.error;

            return of(Action.loginError({ errorResponse: err }));
          }),


          // Al finalizar las operaciones la petición se gestiona la respuesta obtenida
          finalize(async () => {
            if (isLoginOK) {
              this.abrirDialogoMensaje("¡Inicio de sesión correcto!", isLoginOK, idUsuarioResponse);
              this.router.navigateByUrl('mapa');
            } else {
              this.abrirDialogoMensaje(errorResponse, isLoginOK, idUsuarioResponse);
            }
          }),
        )
      }),
    ),
  );

  // *** GESTIÓN DE DIÁLOGOS ***

  abrirDialogoMensaje(message: string, redirection: boolean, idUsuario: string | null): void {
    const dialogRef = this.dialog.open(MessageDialog, {
      data: message,
    });
  
    dialogRef.afterClosed().subscribe(async (result) => {
      if (redirection) {
        // Opciones de menú para el usuario autenticado 
        Header.usuarioAutenticado.set(true);
        // Opciones de menú para el usuario administrador

        if (idUsuario) {
          const admin = await firstValueFrom(this.usuarioService.checkAdmin(idUsuario!))
          Header.usuarioAdministrador.set(admin);
        }
        // Redirección
        this.router.navigateByUrl('mapa');
      }
    });
  }
}
