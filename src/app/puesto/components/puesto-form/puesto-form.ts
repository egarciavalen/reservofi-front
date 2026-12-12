import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from '../../../shared/components/form-controls/input-text/input-text';
import { MatButtonModule } from '@angular/material/button';
import { PuestoService } from '../../services/puesto-service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { PuestoGuardadoDTO } from '../../models/puesto-guardado.dto';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MessageDialog } from '../../../shared/components/dialogs/message-dialog/message-dialog';
import { ChooseDialog } from '../../../shared/components/dialogs/choose-dialog/choose-dialog';
import { PuestoConsultaDTO } from '../../models/puesto-consulta.dto';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';

type PuestoFormModel = {
  nombre: FormControl<string>;
};

@Component({
  selector: 'app-puesto-form',
  imports: [ReactiveFormsModule, CommonModule, InputText, MatButtonModule],
  templateUrl: './puesto-form.html',
  styleUrl: './puesto-form.scss',
})
export class PuestoForm implements OnInit {

 // Inyección de dependencias
  private readonly formBuilder = inject(FormBuilder);
  private readonly puestoService = inject(PuestoService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sharedDialogs = inject(SharedDialogs);

  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);

  public nombreSala: string = "";
  private puestoConsultaDTO!: PuestoConsultaDTO;
  private readonly puestoGuardadoDTO: PuestoGuardadoDTO = new PuestoGuardadoDTO('', '', '', 0 ,0 ,0 ,0);
  
  isValidForm: boolean | null = null;

  // Propiedades adicionales
  readonly nombreMin = 2;
  readonly nombreMax = 5;

  // Identificador del puesto que editar
  idPuesto = this.activatedRoute.snapshot.paramMap.get('id');

  nombre = new FormControl(this.puestoGuardadoDTO.nombre, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.nombreMin),
      Validators.maxLength(this.nombreMax),
    ],
  });

  readonly puestoForm: FormGroup<PuestoFormModel> = this.formBuilder.group({
    nombre: this.nombre,
  });

  ngOnInit() {
    if (this.idPuesto) {

      this.puestoService.findById(this.idPuesto).subscribe({
        next: (puesto) => {
          this.puestoConsultaDTO = puesto;
            
          // Valor de la sala a mostrar
          this.nombreSala = this.puestoConsultaDTO.nombreSala;

          // Guardar los valores en el DTO que se manda al backend
          this.puestoGuardadoDTO.id = this.puestoConsultaDTO.id;
          this.puestoGuardadoDTO.idSala = this.puestoConsultaDTO.idSala;
          this.puestoGuardadoDTO.nombre = this.puestoConsultaDTO.nombre;
          this.puestoGuardadoDTO.coordenadaX = this.puestoConsultaDTO.coordenadaX;
          this.puestoGuardadoDTO.coordenadaY = this.puestoConsultaDTO.coordenadaY;
          this.puestoGuardadoDTO.ancho = this.puestoConsultaDTO.ancho;
          this.puestoGuardadoDTO.alto = this.puestoConsultaDTO.alto;
        },
        error: (error: HttpErrorResponse) => {
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error);
        }}
      );      
    }
  }


  guardar() {
    // Validación de los campos
    this.isValidForm = false;

    if (this.puestoForm.invalid) {
      return;
    }
    this.isValidForm = true;

    // Asignación de los valores recibidos
    const { nombre } = this.puestoForm.getRawValue();

    this.puestoGuardadoDTO.nombre = nombre;

    if (this.idPuesto) {
      // OBSERVABLE
      this.puestoService.update(this.idPuesto, this.puestoGuardadoDTO).subscribe({
        next: () => {
        this.sharedDialogs.abrirDialogoMensajeConRedireccion("¡Puesto actualizado correctamente!", "puesto/list");
        },
        error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error);
        }}
      );
    }
  }

  borrarPuesto() {
    // El resultado del mensaje de aviso determina la acción a realizar
    this.abrirDialogoAviso("¿Seguro que desea borrar el puesto? Se eliminarán las reservas asignadas.");
  }


  // *** GESTIÓN DE DIÁLOGOS ***

  abrirDialogoAviso(message: string) {
    const dialogRef = this.dialog.open(ChooseDialog, {
      data: message,
    });
  
    dialogRef.afterClosed().subscribe((result) => {
      // En el caso que se tenga un resultado con éxito y se haya seleccionado un ID
      if (result && this.idPuesto) {
        // OBSERVABLE
        this.puestoService.delete(this.idPuesto).subscribe({
          next: () => {
            this.sharedDialogs.abrirDialogoMensajeConRedireccion("Puesto eliminado correctamente!", "/puesto/list");
          },
          error: (error: HttpErrorResponse) => {
            this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error);
        }});
      }
    }
  )}
}
