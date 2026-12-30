import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { Login } from './login';
import {Mock, vi} from 'vitest';
import { LoginResponseDTO } from '../../models/login-response.dto';
import { Store } from '@ngrx/store';
import { provideRouter } from '@angular/router';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let store : Store;
  let storeSpy: Mock;

  const initialState = 
  { loginApp: {
    request: {correoCorporativo: '', contrasenia: ''},
    response: {idUsuario: '', token: '', isAdmin: false},
    loading: false,
    loaded: false,
    error: null
    }
  }

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        provideRouter([]),
        provideMockStore({ initialState }),
      ],
    }).compileComponents();

    // Se recupera el store para revisar si se lanza el dispatch (mock)
    store = TestBed.inject(Store);
    storeSpy = vi.spyOn(store, "dispatch");

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Login creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Formulario de login enviado correctamente', () => {

    //Arrange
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
    component.loginForm.setValue({correoCorporativo: '', contrasenia: ''});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(storeSpy).not.toHaveBeenCalled();
  });

  it('Formulario de login, se comprueba que existan los elementos', () => {

    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;

    const selectCorreoInput = compiled.querySelector('input[aria-label="Correo"]') as HTMLInputElement;
    const selectContraseniaInput = compiled.querySelector('input[aria-label="Contraseña"]') as HTMLInputElement;

    // Act
    selectCorreoInput.click();
    selectCorreoInput.value = 'empleado@gmail.com';

    selectContraseniaInput.click();
    selectContraseniaInput.value = '12345';

    // Assert
    expect(selectCorreoInput).not.toBeNull();
    expect(selectCorreoInput.value).toBe('empleado@gmail.com');
    
    expect(selectContraseniaInput).not.toBeNull();
    expect(selectContraseniaInput.value).toBe('12345');

  });
});
