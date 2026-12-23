import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { Login } from './login';
import {vi} from 'vitest';
import { LoginResponseDTO } from '../../models/login-response.dto';
import { Store } from '@ngrx/store';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let store : Store;


  const initialState = 
  { loginApp: {
    request: {correoCorporativo: '', contrasenia: ''},
    response: {idUsuario: '', idToken: '', isAdmin: false},
    loading: false,
    loaded: false,
    error: null
    }
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        provideMockStore({ initialState }),
      ],
    }).compileComponents();

    // Se recupera el store para revisar si se lanza el dispatch
    store = TestBed.inject(Store);

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Login creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Formulario de login enviado correctamente', () => {

    //Arrange
    const storeSpy = vi.spyOn(store, "dispatch");
    component.loginForm.setValue({correoCorporativo: 'empleado@gmail.com', contrasenia: 'empleado'});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(storeSpy).toHaveBeenCalled();
  });

  it('Formulario de login enviado con errores, no se llama al store', () => {
    // Arrange
    const storeSpy = vi.spyOn(store, "dispatch");
    component.loginForm.setValue({correoCorporativo: '', contrasenia: ''});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(storeSpy).not.toHaveBeenCalled();
  });
});
