import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { InputText } from '../../../shared/components/form-controls/input-text/input-text';
import { PuestoGuardadoDTO } from '../../models/puesto-guardado.dto';
import { PuestoService } from '../../services/puesto-service';
import { MessageDialog } from '../../../shared/components/dialogs/message-dialog/message-dialog';
import { HttpErrorResponse } from '@angular/common/http';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';

type PuestoFormModel = {
  nombre: FormControl<string>;
};

@Component({
  selector: 'app-puesto-form-dialog',
  imports: [MatButtonModule, ReactiveFormsModule, CommonModule, MatDialogModule, InputText],
  templateUrl: './puesto-form-dialog.html',
  styleUrl: './puesto-form-dialog.scss',
})

export class PuestoFormDialog implements OnInit {

  private readonly formBuilder = inject(FormBuilder);
  private readonly puestoService = inject(PuestoService);
  private readonly sharedDialogs = inject(SharedDialogs);

  // Referente a los diálogos
  readonly data = inject<PuestoGuardadoDTO>(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<PuestoFormDialog>);

  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);

  private puestoDTO: PuestoGuardadoDTO = new PuestoGuardadoDTO('', '', '', 0, 0, 0, 0);
  isValidForm: boolean | null = null;

  // Propiedades adicionales
  readonly nombreMin = 2;
  readonly nombreMax = 5;

  nombre = new FormControl(this.puestoDTO.nombre, {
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

  ngOnInit(): void {
    this.puestoDTO = this.data;
  }

  async guardar() {
    // Si el formulario NO es válido, finaliza el proceso
    this.isValidForm = false;
    if (this.puestoForm.invalid) {
      return;
    }
    this.isValidForm = true;

    const { nombre } = this.puestoForm.getRawValue();
    this.puestoDTO.nombre = nombre;

    // OBSERVABLE
    this.puestoService.create(this.puestoDTO).subscribe({
      next: () => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion("¡Puesto creado correctamente!");
        this.cerrarDialogo();
      },
      error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error);
        this.cerrarDialogo();
      }}
    );
  }


  // *** GESTIÓN DE DIÁLOGOS ***

  cerrarDialogo(): void {
    // Si se registra que se guarda el nombre, entonces se entiende que se crea el puesto correctamente
    if (this.puestoDTO.nombre.length > 0) {
      this.dialogRef.close(true);
    } else {
      // En caso contrario, indicamos false y NO se guardaría el puesto
      this.dialogRef.close(false);
    }
  }

}
