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

type PuestoFormModel = {
  nombre: FormControl<string>;
};

@Component({
  selector: 'app-puesto-edit',
  imports: [ReactiveFormsModule, CommonModule, InputText, MatButtonModule],
  templateUrl: './puesto-edit.html',
  styleUrl: './puesto-edit.scss',
})
export class PuestoEdit implements OnInit {

 // Inyección de dependencias
  private readonly formBuilder = inject(FormBuilder);
  private readonly puestoService = inject(PuestoService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);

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

  async ngOnInit(): Promise<void> {
    if (this.idPuesto) {
      this.puestoConsultaDTO = await firstValueFrom(this.puestoService.findById(this.idPuesto));
      
      // Guardar los valores del formulario
      this.puestoForm.controls.nombre.setValue(this.puestoConsultaDTO.nombre);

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

    }
  }


  async guardar(): Promise<void> {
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
      // Actualización
      try {
        await firstValueFrom(this.puestoService.update(this.idPuesto, this.puestoGuardadoDTO));
        this.abrirDialogoMensaje("¡Puesto actualizado correctamente!", true);
      } catch (error: any) {
        if (error instanceof HttpErrorResponse) {
          this.abrirDialogoMensaje(error.error, false);
        }
      }
    }
  }

  async borrarPuesto(): Promise<void> {
    // El resultado del mensaje de aviso determina la acción a realizar
    this.abrirDialogoAviso("¿Seguro que desea borrar el puesto? Se eliminarán las reservas asignadas.");
  }


  // *** GESTIÓN DE DIÁLOGOS ***

  abrirDialogoMensaje(message: string, redirection: boolean): void {
    const dialogRef = this.dialog.open(MessageDialog, {
      data: message,
    });
  
    dialogRef.afterClosed().subscribe((result) => {
      if (redirection) {
        this.router.navigateByUrl('puesto/list');
      }
    });
  }

  async abrirDialogoAviso(message: string) {
    const dialogRef = this.dialog.open(ChooseDialog, {
      data: message,
    });
  
  dialogRef.afterClosed().subscribe(async (result) => {
      // En el caso que se tenga un resultado con éxito y se haya seleccionado un ID
      if (result && this.idPuesto) {
        await firstValueFrom(this.puestoService.delete(this.idPuesto));
        this.router.navigateByUrl('/puesto/list');
      }  
    });
  }












}
