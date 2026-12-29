import { Component, inject, signal, WritableSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { FormatDatePipe } from '../../../shared/pipes/format-date.pipe';
import { ReservaConsultaDTO } from '../../models/reserva-consulta.dto';
import { ReservaService } from '../../services/reserva-service';
import { MatDialog } from '@angular/material/dialog';
import { ChooseDialog } from '../../../shared/components/dialogs/choose-dialog/choose-dialog';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Store } from '@ngrx/store';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';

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
  private readonly store = inject(Store);
  private readonly sharedDialogs = inject(SharedDialogs);
  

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
  readonly searchSalaValue = new FormControl('');
  readonly searchPuestoValue = new FormControl('');
  readonly searchCorreoCorporativoValue = new FormControl('');

  ngOnInit() {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.idUsuario = loginResponse.response.idUsuario;
      this.isAdmin = loginResponse.response.isAdmin;
    });

    this.administrador.set(this.isAdmin);

    this.cargarReservas();

    // Configuración del searchValue
    this.searchSalaValue.valueChanges.subscribe(() => this.filter())
    this.searchPuestoValue.valueChanges.subscribe(() => this.filter())
    this.searchCorreoCorporativoValue.valueChanges.subscribe(() => this.filter())

  }

  private cargarReservas() {

    // Si NO es un administrador, recupera la lista entera de reservas
    if (!this.administrador()) {
      const idUsuario = this.idUsuario;
        if (idUsuario != null) {

          // OBSERVABLE
          this.reservaService.findReservaVigenteByUsuarioId(idUsuario).subscribe({
            next: (reservas) => {
              this.reservaConsultaDTOList.set(reservas);            
              this.actualizarRutasSalas();
              // Asignación de las reservas
              this.reservaVistaDTOList.set(this.reservaConsultaDTOList());
            },
            error: (error: HttpErrorResponse) => {
              this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
            }}
          );

        } else {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion('Ha ocurrido un error interno al recuperar el usuario.', 'dialogError');
        }
    } else {
      // OBSERVABLE
      this.reservaService.findAllReservaVigente().subscribe({
        next: (reservas) => {
          this.reservaConsultaDTOList.set(reservas);
          this.actualizarRutasSalas();
          // Asignación de las reservas
          this.reservaVistaDTOList.set(this.reservaConsultaDTOList());        
        },
        error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
        }}
      );

    }
  }

  private actualizarRutasSalas(): void {
    for (const reserva of this.reservaConsultaDTOList()) {
      reserva.rutaImagen = environment.url + reserva.rutaImagen;
    }
  }

  borrarReserva(idReserva: string) {
    // El resultado del mensaje de aviso determina la acción a realizar
    this.abrirDialogoAviso('¿Seguro que desea borrar la reserva?', idReserva);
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


  abrirDialogoAviso(message: string, idReserva: string) {
    const dialogRef = this.dialog.open(ChooseDialog, {
      data: message,
      panelClass: 'dialogInfo'
    });
  

    dialogRef.afterClosed().subscribe((result) => {
      // En el caso que se tenga un resultado con éxito
      if (result) {
        // OBSERVABLE
        this.reservaService.delete(idReserva).subscribe({
          next: () => {
            this.sharedDialogs.abrirDialogoMensajeSinRedireccion('¡Reserva eliminada!', 'dialogSuccess');
            // Se recarga la lista de reservas
            this.cargarReservas();
          },
          error: (error: HttpErrorResponse) => {
            this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
          }}
        )
      }  
    });
  }

}
