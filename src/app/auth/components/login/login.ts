import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginRequestDTO } from '../../models/login-request.dto';
import { CommonModule } from '@angular/common';
import { InputEmail } from '../../../shared/components/form-controls/input-email/input-email';
import { InputPassword } from '../../../shared/components/form-controls/input-password/input-password';
import {MatButtonModule} from '@angular/material/button';
import { Store } from '@ngrx/store';
import { login } from '../../state/actions';
import { RouterLink } from '@angular/router';


type LoginFormModel = {
  correoCorporativo: FormControl<string>;
  contrasenia: FormControl<string>;
};

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, InputEmail, InputPassword, MatButtonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  // Orden: propiedades -> Constructor -> Métodos públicos -> Métodos privados

  // Inyección de dependencias
  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject(Store);


  private readonly loginUser: LoginRequestDTO = new LoginRequestDTO('', '');
  isValidForm: boolean | null = null;

  // Propiedades adicionales
  readonly contraseniaMin = 5;
  readonly contraseniaMax = 15;

  readonly correoCorporativo = new FormControl(this.loginUser.correoCorporativo, {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  readonly contrasenia = new FormControl(this.loginUser.contrasenia, {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(this.contraseniaMin), Validators.maxLength(this.contraseniaMax)],
  });

  readonly loginForm: FormGroup<LoginFormModel> = this.formBuilder.group({
    correoCorporativo: this.correoCorporativo,
    contrasenia: this.contrasenia,
  });

  login() {
    // Si el formulario NO es válido, finaliza el proceso
    this.isValidForm = false;
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isValidForm = true;

    const { correoCorporativo, contrasenia } = this.loginForm.getRawValue();

    this.loginUser.correoCorporativo = correoCorporativo;
    this.loginUser.contrasenia = contrasenia;

    // El store lanza la acción que gestionará los effects/reducer
    this.store.dispatch(login({correoCorporativo: this.loginUser.correoCorporativo, contrasenia: this.loginUser.contrasenia}));

  }
}
