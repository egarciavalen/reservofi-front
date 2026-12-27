import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { InputPassword } from '../../../shared/components/form-controls/input-password/input-password';
import { InputText } from '../../../shared/components/form-controls/input-text/input-text';
import { UsuarioConsultaDTO } from '../../models/usuario-consulta.dto';
import { UsuarioGuardadoDTO } from '../../models/usuario-guardado.dto';
import { UsuarioService } from '../../services/usuario-service';
import { Store } from '@ngrx/store';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';

type ProfileFormModel = {
  nombre: FormControl<string>;
  primerApellido: FormControl<string>;
  segundoApellido: FormControl<string>;
  contrasenia: FormControl<string>;
  contraseniaNueva: FormControl<string | null>;
  contraseniaNuevaRepetida: FormControl<string | null>;
};

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, CommonModule, InputPassword, InputText, MatButtonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  // Orden: propiedades -> Constructor -> Métodos públicos -> Métodos privados

  // Inyección de dependencias
  private readonly formBuilder = inject(FormBuilder);
  private readonly userService = inject(UsuarioService);
  private readonly store = inject(Store);
  private readonly sharedDialogs = inject(SharedDialogs);


  private idUsuario: string | null = null;

  // Datos iniciales
  profileValue: UsuarioGuardadoDTO = new UsuarioGuardadoDTO('', '', '', '', '', '', '', false, []);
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

  readonly nombre = new FormControl(this.profileValue.nombre, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.nombreMin),
      Validators.maxLength(this.nombreMax),
    ],
  });

  readonly primerApellido = new FormControl(this.profileValue.primerApellido, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.primerApellidoMin),
      Validators.maxLength(this.primerApellidoMax),
    ],
  });

  readonly segundoApellido = new FormControl(this.profileValue.segundoApellido, {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.segundoApellidoMin),
      Validators.maxLength(this.segundoApellidoMax),
    ],
  });

  readonly contrasenia = new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(this.contraseniaMin),
      Validators.maxLength(this.contraseniaMax),
    ],
  });

  readonly contraseniaNueva = new FormControl('', {
    nonNullable: false,
    validators: [
      Validators.minLength(this.contraseniaMin),
      Validators.maxLength(this.contraseniaMax),
    ],
  });


  readonly contraseniaNuevaRepetida = new FormControl('', {
    nonNullable: false,
    validators: [
      Validators.minLength(this.contraseniaMin),
      Validators.maxLength(this.contraseniaMax),
    ],
  });


  // Identificador del usuario
  private usuarioId: string | null = null;

  // FormGroup: representa el formulario como una unidad
  // A través de la interfaz declarada asignamos los FormControl indicados previamente
  // Esto nos garantiza que los tipos sean los correctos
  readonly profileForm: FormGroup<ProfileFormModel> = this.formBuilder.group({
    nombre: this.nombre,
    primerApellido: this.primerApellido,
    segundoApellido: this.segundoApellido,
    contrasenia: this.contrasenia,
    contraseniaNueva: this.contraseniaNueva,
    contraseniaNuevaRepetida: this.contraseniaNuevaRepetida,
  });

  ngOnInit(): void {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.idUsuario = loginResponse.response.idUsuario;
    });

    
    // Recuperación del identificador del usuario
    this.usuarioId = this.idUsuario;

    // OBSERVABLE
    this.userService.findById(this.usuarioId!).subscribe({
      next: (usuarioData: UsuarioConsultaDTO) => {
        // NO se rellena la contraseña
        this.profileForm.patchValue({
          nombre: usuarioData.nombre,
          primerApellido: usuarioData.segundoApellido,
          segundoApellido: usuarioData.segundoApellido ?? '',
        });

        // Campos adicionales no incluidos en el formulario
        this.profileValue.correoCorporativo = usuarioData.correoCorporativo;
        this.profileValue.activo = usuarioData.activo;
        this.profileValue.roles = usuarioData.roles;
      },
      error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }
    });
  }

  save() {
    this.isValidForm = false;

    // Si el formulario es inválido, no continúa el proceso
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    this.isValidForm = true;

    const formValue = this.profileForm.getRawValue();

    // Por defecto, se mandará el usuario marcado como activo
    this.profileValue = new UsuarioGuardadoDTO(
      formValue.nombre,
      formValue.primerApellido,
      formValue.segundoApellido,
      formValue.contrasenia,
      formValue.contraseniaNueva,
      formValue.contraseniaNuevaRepetida,
      this.profileValue.correoCorporativo,
      this.profileValue.activo,
      this.profileValue.roles
    );

    // OBSERVABLE
    this.userService.update(this.usuarioId!, this.profileValue).subscribe({
      next: () => {
       this.sharedDialogs.abrirDialogoMensajeConRedireccion('¡Perfil actualizado!', 'mapa', 'dialogSuccess');
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );
  }
}
