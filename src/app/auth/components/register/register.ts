  import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { InputEmail } from '../../../shared/components/form-controls/input-email/input-email';
import { InputPassword } from '../../../shared/components/form-controls/input-password/input-password';
import { InputText } from '../../../shared/components/form-controls/input-text/input-text';
import { RegistroRequestDTO } from '../../models/registro-request';
import { AuthService } from '../../services/auth-service';
import { HttpErrorResponse } from '@angular/common/http';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';
import { RouterLink } from '@angular/router';

type RegisterFormModel = {
  nombre: FormControl<string>;
  primerApellido: FormControl<string>;
  segundoApellido: FormControl<string>;
  correoCorporativo: FormControl<string>;
  contrasenia: FormControl<string>;
};

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    InputEmail,
    InputPassword,
    InputText,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  // Orden: propiedades -> Constructor -> Métodos públicos -> Métodos privados

  // Inyección de dependencias
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly sharedDialogs = inject(SharedDialogs);

  // Datos iniciales
  registerValue: RegistroRequestDTO = new RegistroRequestDTO(
    '',
    '',
    '',
    '',
    '',
    false,
  );
  isValidForm: boolean | null = null;

  // Propiedades adicionales

  readonly nombreMin = 3;
  readonly nombreMax = 20;

  readonly primerApellidoMin = 5;
  readonly primerApellidoMax = 25;

  readonly segundoApellidoMin = 5;
  readonly segundoApellidoMax = 25;

  readonly contraseniaMin = 5;
  readonly contraseniaMax = 15;

  // Declaración e inicialización de FormControls

  // FormControl: represesenta un único campo del formulario
  // Se le asigna el valor del DTO y las validaciones correspondientes

  readonly nombre = new FormControl(this.registerValue.nombre, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.nombreMin),
      Validators.maxLength(this.nombreMax),
    ],
  });

  readonly primerApellido = new FormControl(this.registerValue.primerApellido, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.primerApellidoMin),
      Validators.maxLength(this.primerApellidoMax),
    ],
  });

  readonly segundoApellido = new FormControl(this.registerValue.segundoApellido, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.segundoApellidoMin),
      Validators.maxLength(this.segundoApellidoMax),
    ],
  });

  readonly correoCorporativo = new FormControl(this.registerValue.correoCorporativo, {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  readonly contrasenia = new FormControl(this.registerValue.contrasenia, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.contraseniaMin),
      Validators.maxLength(this.contraseniaMax),
    ],
  });

  // FormGroup: representa el formulario como una unidad
  // A través de la interfaz declarada asignamos los FormControl indicados previamente
  // Esto nos garantiza que los tipos sean los correctos
  readonly registerForm: FormGroup<RegisterFormModel> = this.formBuilder.group({
    nombre: this.nombre,
    primerApellido: this.primerApellido,
    segundoApellido: this.segundoApellido,
    correoCorporativo: this.correoCorporativo,
    contrasenia: this.contrasenia,
  });

  register() {

    this.isValidForm = false;

    // Si el formulario es inválido, no continúa el proceso
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isValidForm = true;

    const formValue = this.registerForm.getRawValue();

    // Por defecto, se mandará el usuario marcado como activo
    this.registerValue = new RegistroRequestDTO(
      formValue.nombre,
      formValue.primerApellido,
      formValue.segundoApellido,
      formValue.correoCorporativo,
      formValue.contrasenia,
      false,
    );
   
    // OBSERVABLE
    this.authService.register(this.registerValue).subscribe({
      next: () => {
       this.sharedDialogs.abrirDialogoMensajeConRedireccion('¡Usuario creado!', 'login', 'dialogSuccess');
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );
  }

}
