import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { Profile } from './profile';
import { UsuarioService } from '../../services/usuario-service';
import { UsuarioConsultaDTO } from '../../models/usuario-consulta.dto';
import { of } from 'rxjs';

describe('Profile', () => {
  let component: Profile;
  let fixture: ComponentFixture<Profile>;
  let usuarioService : UsuarioService;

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
      imports: [Profile],
      providers: [
        provideMockStore({ initialState }),
      ],
    }).compileComponents();

    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue
    usuarioService = TestBed.inject(UsuarioService);
    vi.spyOn(usuarioService, 'findById').mockReturnValue(of(new UsuarioConsultaDTO('1', 'empleado', 'apellido1', 'apellido2', 'empleado@gmail.com', true, [])));
    vi.spyOn(usuarioService, 'update').mockReturnValue(of(new UsuarioConsultaDTO('1', 'empleado', 'apellidoUno', 'apellidoDos', 'empleado@gmail.com', true, [])));

    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Profile creado correctamente', () => {
    expect(component).toBeTruthy();
  });

 it('Formulario de actualización del usuario enviado correctamente', () => {

    //Arrange
    component.profileForm.setValue({nombre: 'empleado', primerApellido: 'apellidoUno', segundoApellido: 'apellidoDos', contrasenia: '123456', contraseniaNueva: null, contraseniaNuevaRepetida: null});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(usuarioService.update).toHaveBeenCalled();
  });

  it('Formulario de actualización del usuario enviado con errores, no se llama al store', () => {
    
    // Arrange
    component.profileForm.setValue({nombre: '', primerApellido: '', segundoApellido: '', contrasenia: '', contraseniaNueva: null, contraseniaNuevaRepetida: null});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(usuarioService.update).not.toHaveBeenCalled();
  });

  it('Formulario de actualización del usuario, se comprueba que existan los elementos', () => {

    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;

    const selectNombreInput = compiled.querySelector('input[aria-label="Nombre"]') as HTMLInputElement;
    const selectPrimerApellidoInput = compiled.querySelector('input[aria-label="Primer apellido"]') as HTMLInputElement;
    const selectSegundoApellidoInput = compiled.querySelector('input[aria-label="Segundo apellido"]') as HTMLInputElement;  
    const selectContraseniaInput = compiled.querySelector('input[aria-label="Contraseña"]') as HTMLInputElement;
    const selectNuevaContraseniaInput = compiled.querySelector('input[aria-label="Nueva contraseña"]') as HTMLInputElement;
    const selectRepetirContraseniaInput = compiled.querySelector('input[aria-label="Repetir contraseña"]') as HTMLInputElement;

    // Act
    selectNombreInput.click();
    selectNombreInput.value = 'Empleado';
    
    selectPrimerApellidoInput.click();
    selectPrimerApellidoInput.value = 'Apellido_1';

    selectSegundoApellidoInput.click();
    selectSegundoApellidoInput.value = 'Apellido_2';

    selectContraseniaInput.click();
    selectContraseniaInput.value = '12345';

    selectNuevaContraseniaInput.click();
    selectNuevaContraseniaInput.value = '67890';

    selectRepetirContraseniaInput.click();
    selectRepetirContraseniaInput.value = '112233';

    // Assert
    expect(selectNombreInput).not.toBeNull();
    expect(selectNombreInput.value).toBe('Empleado');

    expect(selectPrimerApellidoInput).not.toBeNull();
    expect(selectPrimerApellidoInput.value).toBe('Apellido_1');

    expect(selectSegundoApellidoInput).not.toBeNull();
    expect(selectSegundoApellidoInput.value).toBe('Apellido_2');

    expect(selectContraseniaInput).not.toBeNull();
    expect(selectContraseniaInput.value).toBe('12345');

    expect(selectNuevaContraseniaInput).not.toBeNull();
    expect(selectNuevaContraseniaInput.value).toBe('67890');

    expect(selectRepetirContraseniaInput).not.toBeNull();
    expect(selectRepetirContraseniaInput.value).toBe('112233');

  });
});
