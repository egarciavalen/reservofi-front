import { Component, inject, signal, WritableSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { FormatDatePipe } from '../../../shared/pipes/format-date.pipe';
import { ReservaConsultaDTO } from '../../models/reserva-consulta.dto';
import { ReservaService } from '../../services/reserva-service';
import { MatDialog } from '@angular/material/dialog';
import { ChooseDialog } from '../../../shared/components/dialogs/choose-dialog/choose-dialog';
import { UsuarioService } from '../../../usuario/services/usuario-service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { HttpErrorResponse } from '@angular/common/http';
import { MessageDialog } from '../../../shared/components/dialogs/message-dialog/message-dialog';
import { environment } from '../../../../environments/environment';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-reserva-list',
  imports: [FormatDatePipe, MatIconModule, MatCardModule, MatButtonModule, ReactiveFormsModule, MatInputModule],
  templateUrl: './reserva-list.html',
  styleUrl: './reserva-list.scss',
})
export class ReservaList {
  // Inyección de servicios
  private readonly router = inject(Router);
  private readonly reservaService = inject(ReservaService);
  private readonly usuarioService = inject(UsuarioService);
  private readonly store = inject(Store);
  private idUsuario: string | null = null;
  private isAdmin: boolean = false;

  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);

  // Determina si sale el buscador para filtrar por el usuario
  administrador: WritableSignal<boolean> = signal(false);

  // Lista de reservas a cargar
  reservaConsultaDTOList: WritableSignal<ReservaConsultaDTO[]> = signal([]);
  // Lista de reservas a mostrar al usuario
  reservaVistaDTOList: WritableSignal<ReservaConsultaDTO[]> = signal([]);

  // Para el filtrado
  readonly searchSalaValue = new FormControl("");
  readonly searchPuestoValue = new FormControl("");
  readonly searchCorreoCorporativoValue = new FormControl("");

  async ngOnInit(): Promise<void> {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.idUsuario = loginResponse.response.idUsuario;
      this.isAdmin = loginResponse.response.isAdmin;
    });

    try {
      this.administrador.set(this.isAdmin);
      this.cargarReservas();
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        this.abrirDialogoMensaje(error.error);
      }  
    } 

    // Configuración del searchValue
    this.searchSalaValue.valueChanges.subscribe(value => this.filter())
    this.searchPuestoValue.valueChanges.subscribe(value => this.filter())
    this.searchCorreoCorporativoValue.valueChanges.subscribe(value => this.filter())

  }

  private async cargarReservas(): Promise<void> {

    // Si NO es un administrador, recupera la lista entera de reservas
    if (!this.administrador()) {
        const idUsuario = this.idUsuario;
        if (idUsuario != null) {
          try {
            this.reservaConsultaDTOList.set(
              await firstValueFrom(this.reservaService.findReservaVigenteByUsuarioId(idUsuario)),
            );
            this.actualizarRutasSalas();
            // Asignación de las reservas
            this.reservaVistaDTOList.set(this.reservaConsultaDTOList());
          } catch (error: any) {
            if (error instanceof HttpErrorResponse) {
              this.abrirDialogoMensaje(error.error);
            } 
          }
        } else {
          this.abrirDialogoMensaje("Ha ocurrido un error interno al recuperar el usuario.");
        }
    } else {
      try {
        this.reservaConsultaDTOList.set(await firstValueFrom(this.reservaService.findAllReservaVigente()));
        this.actualizarRutasSalas();
        // Asignación de las reservas
        this.reservaVistaDTOList.set(this.reservaConsultaDTOList());
      } catch (error: any) {
        if (error instanceof HttpErrorResponse) {
          this.abrirDialogoMensaje(error.error);
        } 
      }  
    }
  }

  private actualizarRutasSalas(): void {
    for (const reserva of this.reservaConsultaDTOList()) {
      reserva.rutaImagen = environment.url + reserva.rutaImagen;
    }
  }

  async borrarReserva(idReserva: string) {
    // El resultado del mensaje de aviso determina la acción a realizar
    this.abrirDialogoAviso("¿Seguro que desea borrar la reserva?", idReserva);
  }


    private filter() {
      let reservasFiltradas = this.reservaConsultaDTOList()

      if (this.searchSalaValue.value != null && this.searchSalaValue.value.trim().length > 0) {
        reservasFiltradas = reservasFiltradas.filter(reserva => reserva.nombreSala.toLowerCase().includes(this.searchSalaValue.value!.trim().toLowerCase()))
      }

      if (this.searchPuestoValue.value != null && this.searchPuestoValue.value.trim().length > 0) {
        reservasFiltradas = reservasFiltradas.filter(reserva => reserva.nombrePuesto.toLowerCase().includes(this.searchPuestoValue.value!.trim().toLowerCase()))
      }

      if (this.searchCorreoCorporativoValue.value != null && this.searchCorreoCorporativoValue.value.trim().length > 0) {
        reservasFiltradas = reservasFiltradas.filter(reserva => reserva.correoCorporativo.toLowerCase().includes(this.searchCorreoCorporativoValue.value!.trim().toLowerCase()))
      }

      this.reservaVistaDTOList.set(reservasFiltradas);
  }


  // *** GESTIÓN DE DIÁLOGOS ***

  abrirDialogoMensaje(message: string): void {
    const dialogRef = this.dialog.open(MessageDialog, {
      data: message,
    });
  
    dialogRef.afterClosed().subscribe(async (result) => {
      // No aplica cambios
    });
  }

  async abrirDialogoAviso(message: string, idReserva: string) {
    const dialogRef = this.dialog.open(ChooseDialog, {
      data: message,
    });
  

    dialogRef.afterClosed().subscribe(async (result) => {
      // En el caso que se tenga un resultado con éxito
      if (result) {
        await firstValueFrom(this.reservaService.delete(idReserva));
        this.router.navigateByUrl('/reserva/list');  
        // Se recarga la lista de reservas
        this.cargarReservas();
      }  
    });
  }

}
