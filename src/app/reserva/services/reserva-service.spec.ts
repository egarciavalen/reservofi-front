import { TestBed } from '@angular/core/testing';

import { ReservaService } from './reserva-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ReservaConsultaDTO } from '../models/reserva-consulta.dto';
import { ReservaGuardadoDTO } from '../models/reserva-guardado.dto';

describe('ReservaService', () => {
  let reservaService: ReservaService;
  let httpMock: HttpTestingController;

  beforeEach(() => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ],
    });

    reservaService = TestBed.inject(ReservaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Revisar que no quedan peticiones pendientes sin manejar
    httpMock.verify();
  });

  it('ReservaService creado correctamente', () => {
    expect(reservaService).toBeTruthy();
  });


 it('Create correcto', () => {

    // Arrange

    // Variables
    const reservaRequestMock: ReservaGuardadoDTO =  new ReservaGuardadoDTO('1', '1', '1', '01/01/2001', '02/01/2001');
    const reservaResponseMock: ReservaConsultaDTO =  new ReservaConsultaDTO('1', '1', 'empleado@gmail.com', '1', '01/01/2001', '02/01/2001', 'puesto', 'sala', '/imagen', true);
    
    // Respuesta que se espera obtener
    let response: ReservaConsultaDTO | undefined;

    // Act
    reservaService.create(reservaRequestMock).subscribe(() => (response = reservaResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/reserva');
    request.flush(reservaResponseMock);

    // Assert
    expect(request.request.body).toEqual(reservaRequestMock);
    expect(request.request.method).toBe('POST');
    expect(response).toEqual(reservaResponseMock);
  });


 it('FindById correcto', () => {

    // Arrange

    // Variables
    const reservaResponseMock: ReservaConsultaDTO =  new ReservaConsultaDTO('1', '1', 'empleado@gmail.com', '1', '01/01/2001', '02/01/2001', 'puesto', 'sala', '/imagen', true);

    // Respuesta que se espera obtener
    let response: ReservaConsultaDTO | undefined;

    // Act
    reservaService.findById('1').subscribe(() => (response = reservaResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/reserva/1');
    request.flush(reservaResponseMock);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(reservaResponseMock);
  });

 it('FindReservaVigenteByUsuarioId correcto', () => {

    // Arrange

    // Variables
    const idReservaUsuario: string = '1';
    const reservaResponseMock1: ReservaConsultaDTO =  new ReservaConsultaDTO('1', '1', 'empleado@gmail.com', '1', '01/01/2001', '02/01/2001', 'puesto', 'sala', '/imagen', true);
    const reservaResponseMock2: ReservaConsultaDTO =  new ReservaConsultaDTO('2', '1', 'empleado2@gmail.com', '1', '01/01/2001', '02/01/2001', 'puesto', 'sala', '/imagen', true);

    const reservaResponseMockList: ReservaConsultaDTO[] = [reservaResponseMock1, reservaResponseMock2];

    // Respuesta que se espera obtener
    let response: ReservaConsultaDTO[] | undefined;

    // Act
    reservaService.findReservaVigenteByUsuarioId(idReservaUsuario).subscribe(() => (response = reservaResponseMockList));
    const request = httpMock.expectOne(environment.url + 'api/reserva/vigente/usuario/' + idReservaUsuario);
    request.flush(reservaResponseMockList);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(reservaResponseMockList);
  });

 it('FindAllReservaVigente correcto', () => {

    // Arrange

    // Variables
    const reservaResponseMock1: ReservaConsultaDTO =  new ReservaConsultaDTO('1', '1', 'empleado@gmail.com', '1', '01/01/2001', '02/01/2001', 'puesto', 'sala', '/imagen', true);
    const reservaResponseMock2: ReservaConsultaDTO =  new ReservaConsultaDTO('2', '1', 'empleado2@gmail.com', '1', '01/01/2001', '02/01/2001', 'puesto', 'sala', '/imagen', true);

    const reservaResponseMockList: ReservaConsultaDTO[] = [reservaResponseMock1, reservaResponseMock2];

    // Respuesta que se espera obtener
    let response: ReservaConsultaDTO[] | undefined;

    // Act
    reservaService.findAllReservaVigente().subscribe(() => (response = reservaResponseMockList));
    const request = httpMock.expectOne(environment.url + 'api/reserva/vigente');
    request.flush(reservaResponseMockList);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(reservaResponseMockList);
  });

 it('Delete correcto', () => {

    // Arrange
    const id: string = '1';
    let borrado = false;

    // Act
    reservaService.delete(id).subscribe(() => (borrado = true));
    const request = httpMock.expectOne(environment.url + 'api/reserva/1');

    // Assert
    expect(request.request.method).toBe('DELETE');
    expect(borrado).toBeTruthy;
  });

});
