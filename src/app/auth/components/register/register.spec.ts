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

  it('Formulario de registro, se comprueba que existan los elementos', () => {

    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;

    const selectNombreInput = compiled.querySelector('input[aria-label="Nombre"]') as HTMLInputElement;
    const selectPrimerApellidoInput = compiled.querySelector('input[aria-label="Primer apellido"]') as HTMLInputElement;
    const selectSegundoApellidoInput = compiled.querySelector('input[aria-label="Segundo apellido"]') as HTMLInputElement;  
    const selectCorreoInput = compiled.querySelector('input[aria-label="Correo"]') as HTMLInputElement;
    const selectContraseniaInput = compiled.querySelector('input[aria-label="Contraseña"]') as HTMLInputElement;


    // Act
    selectNombreInput.click();
    selectNombreInput.value = 'Empleado';
    
    selectPrimerApellidoInput.click();
    selectPrimerApellidoInput.value = 'Apellido_1';

    selectSegundoApellidoInput.click();
    selectSegundoApellidoInput.value = 'Apellido_2';

    selectCorreoInput.click();
    selectCorreoInput.value = 'empleado@gmail.com';

    selectContraseniaInput.click();
    selectContraseniaInput.value = '12345';

    // Assert
    expect(selectNombreInput).not.toBeNull();
    expect(selectNombreInput.value).toBe('Empleado');

    expect(selectPrimerApellidoInput).not.toBeNull();
    expect(selectPrimerApellidoInput.value).toBe('Apellido_1');

    expect(selectSegundoApellidoInput).not.toBeNull();
    expect(selectSegundoApellidoInput.value).toBe('Apellido_2');

    expect(selectCorreoInput).not.toBeNull();
    expect(selectCorreoInput.value).toBe('empleado@gmail.com');

    expect(selectContraseniaInput).not.toBeNull();
    expect(selectContraseniaInput.value).toBe('12345');

  });
});