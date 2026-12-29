import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from '../../../shared/components/form-controls/input-text/input-text';
import { MatButtonModule } from '@angular/material/button';
import { PuestoService } from '../../services/puesto-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { PuestoGuardadoDTO } from '../../models/puesto-guardado.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { ChooseDialog } from '../../../shared/components/dialogs/choose-dialog/choose-dialog';
import { PuestoConsultaDTO } from '../../models/puesto-consulta.dto';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';
import { MatIcon } from '@angular/material/icon';

type PuestoFormModel = {
  nombre: FormControl<string>;
};

@Component({
  selector: 'app-puesto-form',
  imports: [ReactiveFormsModule, CommonModule, InputText, MatButtonModule, MatIcon],
  templateUrl: './puesto-form.html',
  styleUrl: './puesto-form.scss',
})
export class PuestoForm implements OnInit {

 // Inyección de dependencias
  private readonly formBuilder = inject(FormBuilder);
  private readonly puestoService = inject(PuestoService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly sharedDialogs = inject(SharedDialogs);
  private readonly router = inject(Router);

  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);

  public nombreSala: WritableSignal<string> = signal('');
  private puestoConsultaDTO!: PuestoConsultaDTO;
  private readonly puestoGuardadoDTO: PuestoGuardadoDTO = new PuestoGuardadoDTO('', '', '', 0 ,0 ,0 ,0);
  
  isValidForm: boolean | null = null;

  // Propiedades adicionales
  readonly nombreMin = 1;
  readonly nombreMax = 2;

  // Identificador del puesto que editar
  idPuesto = this.activatedRoute.snapshot.paramMap.get('id');

  nombre = new FormControl('', {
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
          this.nombreSala.set(this.puestoConsultaDTO.nombreSala);

          // Se guarda el nombre del puesto en el formulario
          this.puestoForm.controls.nombre.setValue(this.puestoConsultaDTO.nombre);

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
          this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
        }}
      );      
    }
  }


  guardar() {
    // Validación de los campos
    this.isValidForm = false;

    if (this.puestoForm.invalid) {
      this.puestoForm.markAllAsTouched();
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
        this.sharedDialogs.abrirDialogoMensajeConRedireccion('¡Puesto actualizado!', 'puesto', 'dialogSuccess');
        },
        error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
        }}
      );
    }
  }

  borrarPuesto() {
    // El resultado del mensaje de aviso determina la acción a realizar
    this.abrirDialogoAvisoBorrado('¿Seguro que desea borrar el puesto? Se eliminarán las reservas asignadas.');
  }

  volverListadoPuestos() {
    this.abrirDialogoAvisoAtras('¿Seguro que desea cancelar la operación? Se eliminarán los cambios no guardados.');
  }

  // *** GESTIÓN DE DIÁLOGOS ***

  abrirDialogoAvisoBorrado(message: string) {
    const dialogRef = this.dialog.open(ChooseDialog, {
      data: message,
      panelClass: 'dialogInfo'
    });
  
    dialogRef.afterClosed().subscribe((result) => {
      // En el caso que se tenga un resultado con éxito y se haya seleccionado un ID
      if (result && this.idPuesto) {
        // OBSERVABLE
        this.puestoService.delete(this.idPuesto).subscribe({
          next: () => {
            this.sharedDialogs.abrirDialogoMensajeConRedireccion('¡Puesto eliminado!', '/puesto', 'dialogSuccess');
          },
          error: (error: HttpErrorResponse) => {
            this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
        }});
      }
    }
  )}

  abrirDialogoAvisoAtras(message: string) {
    const dialogRef = this.dialog.open(ChooseDialog, {
      data: message,
      panelClass: 'dialogInfo'
    });
  
    dialogRef.afterClosed().subscribe((result) => {
        // En el caso que se haya aceptado la opción
        if (result) {
          this.router.navigateByUrl('puesto');
        }  
      });
  }

}
