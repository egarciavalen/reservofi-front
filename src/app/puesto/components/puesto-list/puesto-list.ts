import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { PuestoService } from '../../services/puesto-service';
import { PuestoConsultaDTO } from '../../models/puesto-consulta.dto';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ChooseDialog } from '../../../shared/components/dialogs/choose-dialog/choose-dialog';
import { MatInputModule } from '@angular/material/input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';

@Component({
  selector: 'app-puesto-list',
  imports: [MatIconModule, MatCardModule, MatButtonModule, ReactiveFormsModule, MatInputModule],
  templateUrl: './puesto-list.html',
  styleUrl: './puesto-list.scss',
})
export class PuestoList {

 // Inyección de servicios
  private readonly router = inject(Router);
  private readonly puestoService = inject(PuestoService);
  private readonly sharedDialogs = inject(SharedDialogs);
  
  // Lista de puestos a cargar
  puestoConsultaDTOList: WritableSignal<PuestoConsultaDTO[]> = signal([]);
  // Lista de puestos a mostrar
  puestoVistaDTOList: WritableSignal<PuestoConsultaDTO[]> = signal([]);


  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);
  
  // Para el filtrado
  readonly searchSalaValue = new FormControl('');
  readonly searchPuestoValue = new FormControl('');

  ngOnInit(): void {
    this.cargarPuestos();

    // Configuración del searchValue
    this.searchSalaValue.valueChanges.subscribe(value => this.filter())
    this.searchPuestoValue.valueChanges.subscribe(value => this.filter())
  }

  private cargarPuestos() {

    // OBSERVABLE
    this.puestoService.findAll().subscribe({
      next: (puestos) => {
        this.puestoConsultaDTOList.set(puestos);
        this.actualizarRutasSalas();
        // Cargar en la vista
        this.puestoVistaDTOList.set(this.puestoConsultaDTOList());
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );
  }

  private actualizarRutasSalas(): void {
    for (const puesto of this.puestoConsultaDTOList()) {
      puesto.rutaImagen = environment.url+ puesto.rutaImagen;
    }
  }

  editarPuesto(id: string): void {
    this.router.navigateByUrl('/puesto/form/' + id);
  }

  filter() {
      let puestosFiltrados = this.puestoConsultaDTOList()

      if (this.searchSalaValue.value != null && this.searchSalaValue.value.trim().length > 0) {
        puestosFiltrados = puestosFiltrados.filter(puesto => puesto.nombreSala.toLowerCase().includes(this.searchSalaValue.value!.trim().toLowerCase()))
      }

      if (this.searchPuestoValue.value != null && this.searchPuestoValue.value.trim().length > 0) {
        puestosFiltrados = puestosFiltrados.filter(puesto => puesto.nombre.toLowerCase().includes(this.searchPuestoValue.value!.trim().toLowerCase()))
      }

      this.puestoVistaDTOList.set(puestosFiltrados);
  }

  // *** GESTIÓN DE DIÁLOGOS ***


  abrirDialogoAviso(message: string, idPuesto: string) {
    const dialogRef = this.dialog.open(ChooseDialog, {
      data: message,
      panelClass: 'dialogInfo'
    });
  

  dialogRef.afterClosed().subscribe((result) => {
      // En el caso que se tenga un resultado con éxito
      if (result) {
        // OBSERVABLE
        this.puestoService.delete(idPuesto).subscribe({
          next: () => {
            this.router.navigateByUrl('/puesto');  
             // Se recarga la lista de reservas
            this.cargarPuestos();
          },
          error: (error: HttpErrorResponse) => {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
          }}
        );
      }  
    });
  }
}
