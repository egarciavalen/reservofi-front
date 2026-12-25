import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { UsuarioList } from './usuario-list';
import { UsuarioService } from '../../services/usuario-service';
import { UsuarioConsultaDTO } from '../../models/usuario-consulta.dto';
import { of } from 'rxjs';

describe('UsuarioList', () => {
  let component: UsuarioList;
  let fixture: ComponentFixture<UsuarioList>;
  let usuarioService: UsuarioService;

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
      imports: [UsuarioList],
      providers: [
        provideMockStore({ initialState }),
      ],
    }).compileComponents();


    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue


    const usuarioResponseMock1: UsuarioConsultaDTO =  new UsuarioConsultaDTO('1', 'empleado', 'apellido1', 'apellido2', 'empleado@gmail.com', true, []);
    const usuarioResponseMock2: UsuarioConsultaDTO =  new UsuarioConsultaDTO('2', 'empleado2', 'apellido1Cambio', 'apellido2Cambio', 'empleado2@gmail.com', true, []);
    const usuarioResponseMockList: UsuarioConsultaDTO[] = [usuarioResponseMock1, usuarioResponseMock2];
  
    usuarioService = TestBed.inject(UsuarioService);
    vi.spyOn(usuarioService, 'findAll').mockReturnValue(of(usuarioResponseMockList));

    fixture = TestBed.createComponent(UsuarioList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('UsuarioList creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Recuperación del listado de usuarios del administrador', () => {

    //Arrange (realizado en el beforeEach)

    // Act
    const usuarioList: UsuarioConsultaDTO[] = component.usuarioConsultaDTOList();

    // Assert
    expect(usuarioService.findAll).toHaveBeenCalled();
    expect(usuarioList.length).toBe(2);
    // Primer usuario
    expect(usuarioList[0].id).toBe('1');
    expect(usuarioList[0].nombre).toBe('empleado');
    expect(usuarioList[0].primerApellido).toBe('apellido1');
    expect(usuarioList[0].segundoApellido).toBe('apellido2');
    expect(usuarioList[0].correoCorporativo).toBe('empleado@gmail.com');
    expect(usuarioList[0].activo).toBe(true);
    expect(usuarioList[0].roles).toEqual([]);
    // Segundo usuario
    expect(usuarioList[1].id).toBe('2');
    expect(usuarioList[1].nombre).toBe('empleado2');
    expect(usuarioList[1].primerApellido).toBe('apellido1Cambio');
    expect(usuarioList[1].segundoApellido).toBe('apellido2Cambio');
    expect(usuarioList[1].correoCorporativo).toBe('empleado2@gmail.com');
    expect(usuarioList[1].activo).toBe(true);
    expect(usuarioList[1].roles).toEqual([]);
  });

});
