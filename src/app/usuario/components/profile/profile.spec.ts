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
    response: {idUsuario: '', idToken: '', isAdmin: false},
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
});
