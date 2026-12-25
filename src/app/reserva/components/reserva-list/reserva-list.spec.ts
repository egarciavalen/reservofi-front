import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReservaList } from './reserva-list';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { ReservaService } from '../../services/reserva-service';
import { ReservaConsultaDTO } from '../../models/reserva-consulta.dto';
import { of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Store } from '@ngrx/store';
import { Mock } from 'vitest';

describe('ReservaList', () => {
  let component: ReservaList;
  let fixture: ComponentFixture<ReservaList>;
  let reservaService : ReservaService;
  let storeMock: MockStore;


  const initialState = 
  { loginApp: {
    request: {correoCorporativo: '', contrasenia: ''},
    response: {idUsuario: '1', token: '', isAdmin: false},
    loading: false,
    loaded: false,
    error: null
    }
  }

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [ReservaList],
      providers: [
        provideMockStore({ initialState }),
      ],
    }).compileComponents();

    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue

    const reservaResponseMock1: ReservaConsultaDTO =  new ReservaConsultaDTO('1', '1', 'empleado@gmail.com', '1', '01/01/2001', '02/01/2001', 'puesto', 'sala', '/imagen', true);
    const reservaResponseMock2: ReservaConsultaDTO =  new ReservaConsultaDTO('2', '1', 'empleado2@gmail.com', '1', '01/01/2001', '02/01/2001', 'puesto', 'sala', '/imagen', true);
    const reservaResponseMockList: ReservaConsultaDTO[] = [reservaResponseMock1, reservaResponseMock2];

    reservaService = TestBed.inject(ReservaService);
    vi.spyOn(reservaService, 'findReservaVigenteByUsuarioId').mockReturnValue(of(reservaResponseMockList));
    vi.spyOn(reservaService, 'findAllReservaVigente').mockReturnValue(of(reservaResponseMockList));

    // Se recupera el store para poder cambiar el estado
    storeMock = TestBed.inject(MockStore);
  });

  it('ReservaList creado correctamente', async () => {

    // Arrange
    fixture = TestBed.createComponent(ReservaList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    expect(component).toBeTruthy();
  });

  it('Recuperación del listado de reservas asignadas al usuario', async () => {

    //Arrange (separado para indicar estado inicial)
    const initialState = 
    { loginApp: {
      request: {correoCorporativo: '', contrasenia: ''},
      response: {idUsuario: '1', token: '', isAdmin: false},
      loading: false,
      loaded: false,
      error: null
      }
    }
    storeMock.setState(initialState);
    fixture = TestBed.createComponent(ReservaList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    // Act
    const reservaList: ReservaConsultaDTO[] = component.reservaConsultaDTOList();

    // Assert
    expect(reservaService.findReservaVigenteByUsuarioId).toHaveBeenCalled();
    expect(reservaList.length).toBe(2);

    // Primera reserva
    expect(reservaList[0].id).toBe('1');
    expect(reservaList[0].idUsuario).toBe('1');
    expect(reservaList[0].correoCorporativo).toBe('empleado@gmail.com');
    expect(reservaList[0].idPuesto).toBe('1');
    expect(reservaList[0].fechaInicio).toBe('01/01/2001');
    expect(reservaList[0].fechaFin).toBe('02/01/2001');
    expect(reservaList[0].nombrePuesto).toBe('puesto');
    expect(reservaList[0].nombreSala).toBe('sala');
    expect(reservaList[0].rutaImagen).toBe(environment.url + '/imagen');
    expect(reservaList[0].reservaActiva).toBe(true);
    // Segunda reserva
    expect(reservaList[1].id).toBe('2');
    expect(reservaList[1].idUsuario).toBe('1');
    expect(reservaList[1].correoCorporativo).toBe('empleado2@gmail.com');
    expect(reservaList[1].idPuesto).toBe('1');
    expect(reservaList[1].fechaInicio).toBe('01/01/2001');
    expect(reservaList[1].fechaFin).toBe('02/01/2001');
    expect(reservaList[1].nombrePuesto).toBe('puesto');
    expect(reservaList[1].nombreSala).toBe('sala');
    expect(reservaList[1].rutaImagen).toBe(environment.url + '/imagen');
    expect(reservaList[1].reservaActiva).toBe(true);
  });

 it('Recuperación del listado de reservas asignadas al administrador', async () => {

    //Arrange (separado para indicar estado inicial)
    const initialState = 
    { loginApp: {
      request: {correoCorporativo: '', contrasenia: ''},
      response: {idUsuario: '1', token: '', isAdmin: true},
      loading: false,
      loaded: false,
      error: null
      }
    }
    storeMock.setState(initialState);
    fixture = TestBed.createComponent(ReservaList);
    component = fixture.componentInstance;
    await fixture.whenStable();

    // Act
    const reservaList: ReservaConsultaDTO[] = component.reservaConsultaDTOList();

    // Assert
    expect(reservaService.findAllReservaVigente).toHaveBeenCalled();
    expect(reservaList.length).toBe(2);

    // Primera reserva
    expect(reservaList[0].id).toBe('1');
    expect(reservaList[0].idUsuario).toBe('1');
    expect(reservaList[0].correoCorporativo).toBe('empleado@gmail.com');
    expect(reservaList[0].idPuesto).toBe('1');
    expect(reservaList[0].fechaInicio).toBe('01/01/2001');
    expect(reservaList[0].fechaFin).toBe('02/01/2001');
    expect(reservaList[0].nombrePuesto).toBe('puesto');
    expect(reservaList[0].nombreSala).toBe('sala');
    expect(reservaList[0].rutaImagen).toBe(environment.url + '/imagen');
    expect(reservaList[0].reservaActiva).toBe(true);
    // Segunda reserva
    expect(reservaList[1].id).toBe('2');
    expect(reservaList[1].idUsuario).toBe('1');
    expect(reservaList[1].correoCorporativo).toBe('empleado2@gmail.com');
    expect(reservaList[1].idPuesto).toBe('1');
    expect(reservaList[1].fechaInicio).toBe('01/01/2001');
    expect(reservaList[1].fechaFin).toBe('02/01/2001');
    expect(reservaList[1].nombrePuesto).toBe('puesto');
    expect(reservaList[1].nombreSala).toBe('sala');
    expect(reservaList[1].rutaImagen).toBe(environment.url + '/imagen');
    expect(reservaList[1].reservaActiva).toBe(true);
  });

});
