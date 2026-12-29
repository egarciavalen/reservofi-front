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
import { MatInputModule } from '@angular/material/input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-usuario-list',
  imports: [MatTableModule, MatCheckboxModule, MatIconModule, MatButtonModule, MatInputModule, ReactiveFormsModule],
  templateUrl: './usuario-list.html',
  styleUrl: './usuario-list.scss',
})
export class UsuarioList implements OnInit {

  private readonly usuarioService = inject(UsuarioService);
  private readonly store = inject(Store);
  private readonly sharedDialogs = inject(SharedDialogs);

  private idUsuario: string | null = null;

  // Lista de usuarios a cargar
  usuarioConsultaDTOList: WritableSignal<UsuarioConsultaDTO[]> = signal([]);
  // Lista de usuarios a mostrar
  usuarioVistaDTOList: WritableSignal<UsuarioConsultaDTO[]> = signal([]);

  columnsToDisplay = ['usuario', 'correoCorporativo', 'activo', 'button'];

  // Para determinar si el usuario es administrador y en función de eso limitar su acceso
  administrador: WritableSignal<boolean> = signal(false);

  // Para el filtrado
  readonly searchCorreoValue = new FormControl('');
  readonly searchActivoValue = new FormControl(true);

  ngOnInit() {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.idUsuario = loginResponse.response.idUsuario;
    });
    this.cargarListaUsuarios();

    // Configuración del searchValue
    this.searchCorreoValue.valueChanges.subscribe(() => this.filter())
    this.searchActivoValue.valueChanges.subscribe(() => this.filter())
  }

  private cargarListaUsuarios() {
    // OBSERVABLE
    this.usuarioService.findAll().subscribe({
      next: (usuarios) => {
        this.usuarioConsultaDTOList.set(usuarios.sort((a, b) => a.nombre.localeCompare(b.nombre))); 
        this.filter();
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );
  }

  toggleActivo(usuario: UsuarioConsultaDTO) {

    if (usuario.id == this.idUsuario) {
      this.sharedDialogs.abrirDialogoMensajeSinRedireccion('El sistema no permite que el administrador autenticado se quite el acceso al sistema a sí mismo. Si es necesario, por favor, entre con otra cuenta de administrador para hacer el cambio.', 'dialogError');
      this.cargarListaUsuarios();
    } else {
      let message = '';
      if (usuario.activo) {
        message = '¡Usuario desactivado!';
      } else {
        message = '¡Usuario activado!';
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
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(message, 'dialogSuccess');
        },
        error: (error: HttpErrorResponse) => {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
        }}
      ); 
    }
  }

  toggleAdmin(usuario: UsuarioConsultaDTO) {

    if (usuario.id == this.idUsuario) {
      this.sharedDialogs.abrirDialogoMensajeSinRedireccion('El sistema no permite que el administrador autenticado se quite privilegios a sí mismo. Si es necesario, por favor, entre con otra cuenta de administrador para hacer el cambio.', 'dialogError');
      this.cargarListaUsuarios();
    } else {
      let message = '';
      if (!this.isAdmin(usuario)) {
        message = '¡Usuario promovido a administrador!';
      } else {
        message = '¡Usuario rebajado a empleado!';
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
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(message, 'dialogSuccess');
        },
        error: (error: HttpErrorResponse) => {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
        }}
      ); 
    }
  }
  revisarFiltroActivo() {
    let checkActivo: boolean = true;
    for (const usuario of this.usuarioVistaDTOList()) {
      if (usuario.activo === false) {
        // Si hay al menos un usuario no activo, se deja el check
        // En caso contrario, se vuelve a indicar el check a true
        checkActivo = false;
        break;
      }
    }
    console.log(checkActivo);
    this.searchActivoValue.setValue(checkActivo);
  }

  isAdmin(usuario: UsuarioConsultaDTO): boolean {
    if (usuario.roles != null) {
      for (const rol of usuario.roles) {
        if (rol.nombre === 'Administrador') {
          return true;
        }
      }
    }
    return false;
  }

  filter() {
      let usuariosFiltrados = this.usuarioConsultaDTOList();

      if (this.searchCorreoValue.value != null && this.searchCorreoValue.value.trim().length > 0) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => usuario.correoCorporativo.toLowerCase().includes(this.searchCorreoValue.value!.trim().toLowerCase()))
      }

      if (this.searchActivoValue.value != null) {
        usuariosFiltrados = usuariosFiltrados.filter(usuario => usuario.activo === this.searchActivoValue.value)
      }
     
      // Se muestra la lista de usuarios filtrados, NO la lista original completa
      this.usuarioVistaDTOList.set(usuariosFiltrados);
  }

}
