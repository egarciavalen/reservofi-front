import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SalaGuardadoDTO } from '../../models/sala-guardado.dto';
import { SalaService } from '../../services/sala-service';
import { InputText } from '../../../shared/components/form-controls/input-text/input-text';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { ChooseDialog } from '../../../shared/components/dialogs/choose-dialog/choose-dialog';
import { HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';

type SalaFormModel = {
  nombre: FormControl<string>;
  imagen: FormControl<File | null>;
};
@Component({
  selector: 'app-sala-form',
  imports: [ReactiveFormsModule, CommonModule, InputText, MatButtonModule, MatIconModule],
  templateUrl: './sala-form.html',
  styleUrl: './sala-form.scss',
})
export class SalaForm implements OnInit {
  // Inyección de dependencias
  private readonly formBuilder = inject(FormBuilder);
  private readonly salaService = inject(SalaService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sharedDialogs = inject(SharedDialogs);

  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);

  private readonly salaGuardadoDTO: SalaGuardadoDTO = new SalaGuardadoDTO('', null);
  isValidForm: boolean | null = null;

  // Propiedades adicionales
  readonly nombreMin = 5;
  readonly nombreMax = 30;
  nombreImagen = '';
  rutaMostrarImagen = '';

  // Para determinar si se edita o crea una sala nueva
  idSala = this.activatedRoute.snapshot.paramMap.get('id');

  // Para la carga previa de imágenes
  urlImagenPrevia : string | null = null;

  nombre = new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.nombreMin),
      Validators.maxLength(this.nombreMax),
    ],
  });

  // Si ya existe la sala, entonces la validación deja de ser obligatoria y se oculta del formulario
  readonly imagen = new FormControl(this.salaGuardadoDTO.imagen, {
    nonNullable: true,
    validators: this.idSala != null ? [] : [Validators.required],
  });

  readonly salaForm: FormGroup<SalaFormModel> = this.formBuilder.group({
    nombre: this.nombre,
    imagen: this.imagen,
  });

  ngOnInit() {
    // Si es una actualización, se rellenan los campos correspondientes
    if (this.idSala) {

    // OBSERVABLE
    this.salaService.findById(this.idSala).subscribe({
      next: (sala) => {
        this.salaForm.controls.nombre.setValue(sala.nombre);
        this.nombreImagen = sala.nombreImagen;
        this.rutaMostrarImagen = environment.url + sala.rutaImagen;   
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    )}
  }

  mostrarNombreFichero(event: Event) {
    const input = event.target as HTMLInputElement;
    const file: File | undefined = input.files?.[0];
    if (file) {
      this.nombreImagen = file.name; // Marcar el nombre del fichero para aportar feedback
      this.imagen.setValue(file); // Desde formControl da problemas; se guarda el fichero en el evento

      if (file === null) {
        return;
      }
      this.urlImagenPrevia = URL.createObjectURL(file);
    }

  }

  guardar() {
    // Validación de los campos
    this.isValidForm = false;

    if (this.salaForm.invalid) {
      this.salaForm.markAllAsTouched();
      return;
    }

    this.isValidForm = true;
    // Creación de un FormData con la información necesaria
    const formData: FormData = this.getFormData();

    if (this.idSala) {
      // Actualización

      // OBSERVABLE
      this.salaService.update(this.idSala, formData).subscribe({
        next: () => {
        this.sharedDialogs.abrirDialogoMensajeConRedireccion('¡Sala actualizada!', '/sala', 'dialogSuccess');
        },
        error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
        }}
      );

    } else {
      // Creación

      // OBSERVABLE
      this.salaService.create(formData).subscribe({
        next: () => {
        this.sharedDialogs.abrirDialogoMensajeConRedireccion('¡Sala creada!', '/sala', 'dialogSuccess');
        },
        error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
        }}
      );
    }
  }

  borrarSala() {
    // El resultado del mensaje de aviso determina la acción a realizar
    this.abrirDialogoAvisoBorrado('¿Seguro que desea borrar la sala? Se eliminarán los puestos y reservas asignados.');
  }

  private getFormData(): FormData {
    // Obtención de valores y asignación al DTO
    const { nombre, imagen } = this.salaForm.getRawValue();
    this.salaGuardadoDTO.nombre = nombre;
    this.salaGuardadoDTO.imagen = imagen;

    // Creación de un FormData para poder mandar MultipartFile
    const formData: FormData = new FormData();
    formData.append('nombre', this.salaGuardadoDTO.nombre);
    if (this.salaGuardadoDTO.imagen != null) {
      formData.append('imagen', this.salaGuardadoDTO.imagen);
    }
    return formData;
  }

  volverListadoSalas() {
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
        if (result && this.idSala) {
          this.salaService.delete(this.idSala).subscribe({
            next: () => {
              this.sharedDialogs.abrirDialogoMensajeConRedireccion('¡Sala eliminada!', '/sala', 'dialogSuccess');
            },
            error: (error: HttpErrorResponse) => {
              this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
            }}
          )
        }  
      });
  }

  abrirDialogoAvisoAtras(message: string) {
    const dialogRef = this.dialog.open(ChooseDialog, {
      data: message,
      panelClass: 'dialogInfo'
    });
  
    dialogRef.afterClosed().subscribe((result) => {
        // En el caso que se haya aceptado la opción
        if (result) {
          this.router.navigateByUrl('sala');
        }  
      });
  }

}
