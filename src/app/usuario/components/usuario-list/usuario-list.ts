import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import { UsuarioConsultaDTO } from '../../models/usuario-consulta.dto';
import { UsuarioService } from '../../services/usuario-service';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { HttpErrorResponse } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';
import { finalize } from 'rxjs';
@Component({
  selector: 'app-usuario-list',
  imports: [MatTableModule, MatCheckboxModule, MatIconModule, MatButtonModule],
  templateUrl: './usuario-list.html',
  styleUrl: './usuario-list.scss',
})
export class UsuarioList implements OnInit {

  private readonly usuarioService = inject(UsuarioService);
  private readonly store = inject(Store);
  private readonly sharedDialogs = inject(SharedDialogs);

  private idUsuario: string | null = null;

  usuarioConsultaDTOList: WritableSignal<UsuarioConsultaDTO[]> = signal([]);
  columnsToDisplay = ['nombre', 'primerApellido', 'segundoApellido', 'correoCorporativo', 'activo', 'button'];

  // Para determinar si el usuario es administrador y en función de eso limitar su acceso
  administrador: WritableSignal<boolean> = signal(false);


  ngOnInit() {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.idUsuario = loginResponse.response.idUsuario;
    });
    this.cargarListaUsuarios();
  }

  private cargarListaUsuarios() {
    // OBSERVABLE
    this.usuarioService.findAll().subscribe({
      next: (usuarios) => {
        this.usuarioConsultaDTOList.set(usuarios.sort((a, b) => a.nombre.localeCompare(b.nombre))); 
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error);
      }}
    );
  }

  toggleActivo(usuario: UsuarioConsultaDTO) {

    if (usuario.id == this.idUsuario) {
      this.sharedDialogs.abrirDialogoMensajeSinRedireccion("El sistema no permite que el administrador autenticado se quite el acceso al sistema a sí mismo. Si es necesario, por favor, entre con otra cuenta de administrador para hacer el cambio.");
      this.cargarListaUsuarios();
    } else {
      let message = "";
      if (usuario.activo) {
        message = "¡Usuario desactivado correctamente!";
      } else {
        message = "¡Usuario activado correctamente!";
      }

      // OBSERVABLE
      this.usuarioService.toggleActivo(usuario.id)
        .pipe(
          finalize(() => {
            this.cargarListaUsuarios();
          }),
      )
      .subscribe({
        next: () => {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(message);
        },
        error: (error: HttpErrorResponse) => {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error);
        }}
      ); 
    }
  }

  toggleAdmin(usuario: UsuarioConsultaDTO) {

    if (usuario.id == this.idUsuario) {
      this.sharedDialogs.abrirDialogoMensajeSinRedireccion("El sistema no permite que el administrador autenticado se quite privilegios a sí mismo. Si es necesario, por favor, entre con otra cuenta de administrador para hacer el cambio.");
      this.cargarListaUsuarios();
    } else {
      let message = "";
      if (!this.isAdmin(usuario)) {
        message = "¡Usuario promovido a administrador!";
      } else {
        message = "¡Usuario rebajado a empleado!";
      }

      // OBSERVABLE
      this.usuarioService.toggleAdmin(usuario.id)
        .pipe(
          finalize(() => {
            this.cargarListaUsuarios();
          }),
      )
      .subscribe({
        next: () => {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(message);
        },
        error: (error: HttpErrorResponse) => {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error);
        }}
      ); 
    }
  }

  isAdmin(usuario: UsuarioConsultaDTO): boolean {
    if (usuario.roles != null) {
      for (const rol of usuario.roles) {
        if (rol.nombre === "Administrador") {
          return true;
        }
      }
    }
    return false;
  }
}
