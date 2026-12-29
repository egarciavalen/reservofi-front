import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Register } from './register';
import { AuthService } from '../../services/auth-service';
import { of } from 'rxjs';
import { RegistroResponseDTO } from '../../models/registro-response';
import { provideRouter } from '@angular/router';

describe('Register', () => {
  let component: Register;
  let fixture: ComponentFixture<Register>;
  let authService : AuthService;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();

    await TestBed.configureTestingModule({
      imports: [Register],
      providers: [provideRouter([])]
    }).compileComponents();

    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue
    authService = TestBed.inject(AuthService);
    vi.spyOn(authService, 'register').mockReturnValue(of(new RegistroResponseDTO('prueba', 'prueba', 'prueba', 'prueba', false)));

    fixture = TestBed.createComponent(Register);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Register creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Formulario de registro enviado correctamente', () => {

    //Arrange
    component.registerForm.setValue({nombre: 'empleado', primerApellido: 'apellidoUno', segundoApellido: 'apellidoDos', correoCorporativo: 'empleado@gmail.com', contrasenia: 'empleado'});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(authService.register).toHaveBeenCalled();
  });

  it('Formulario de registro enviado con errores, no se llama al store', () => {
    
    // Arrange
    component.registerForm.setValue({nombre: '', primerApellido: '', segundoApellido: '', correoCorporativo: '', contrasenia: ''});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(authService.register).not.toHaveBeenCalled();
  });
});