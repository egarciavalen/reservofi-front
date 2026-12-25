import { TestBed } from '@angular/core/testing';

import { PuestoService } from './puesto-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { PuestoGuardadoDTO } from '../models/puesto-guardado.dto';
import { PuestoConsultaDTO } from '../models/puesto-consulta.dto';
import { environment } from '../../../environments/environment';

describe('PuestoService', () => {
  let puestoService: PuestoService;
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

    puestoService = TestBed.inject(PuestoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Revisar que no quedan peticiones pendientes sin manejar
    httpMock.verify();
  });

  it('PuestoService creado correctamente', () => {
    expect(puestoService).toBeTruthy();
  });

 it('Create correcto', () => {

    // Arrange

    // Variables
    const puestoRequestMock: PuestoGuardadoDTO =  new PuestoGuardadoDTO('1', '1', 'puesto', 1.11, 1.11, 1, 1);
    const puestoResponseMock: PuestoConsultaDTO =  new PuestoConsultaDTO('1', '1', 'puesto', 1.11, 1.11, 1, 1, 'sala', '/imagen', []);
    
    // Respuesta que se espera obtener
    let response: PuestoConsultaDTO | undefined;

    // Act
    puestoService.create(puestoRequestMock).subscribe(() => (response = puestoResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/puesto');
    request.flush(puestoResponseMock);

    // Assert
    expect(request.request.body).toEqual(puestoRequestMock);
    expect(request.request.method).toBe('POST');
    expect(response).toEqual(puestoResponseMock);
  });

 it('FindAll correcto', () => {

    // Arrange

    // Variables
    const puestoResponseMock1: PuestoConsultaDTO =  new PuestoConsultaDTO('1', '1', 'puesto', 1.11, 1.11, 1, 1, 'sala', '/imagen', []);
    const puestoResponseMock2: PuestoConsultaDTO =  new PuestoConsultaDTO('2', '2', 'puesto', 1.11, 1.11, 1, 1, 'sala', '/imagen', []);

    const puestoResponseMockList: PuestoConsultaDTO[] = [puestoResponseMock1, puestoResponseMock2];

    // Respuesta que se espera obtener
    let response: PuestoConsultaDTO[] | undefined;

    // Act
    puestoService.findAll().subscribe(() => (response = puestoResponseMockList));
    const request = httpMock.expectOne(environment.url + 'api/puesto');
    request.flush(puestoResponseMockList);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(puestoResponseMockList);
  });

 it('FindById correcto', () => {

    // Arrange

    // Variables
    const puestoResponseMock: PuestoConsultaDTO =  new PuestoConsultaDTO('1', '1', 'puesto', 1.11, 1.11, 1, 1, 'sala', '/imagen', []);

    // Respuesta que se espera obtener
    let response: PuestoConsultaDTO | undefined;

    // Act
    puestoService.findById('1').subscribe(() => (response = puestoResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/puesto/1');
    request.flush(puestoResponseMock);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(puestoResponseMock);
  });


 it('Update correcto', () => {

    // Arrange

    // Variables
    const puestoRequestMock: PuestoGuardadoDTO =  new PuestoGuardadoDTO('1', '1', 'puestoCambio', 1.11, 1.11, 1, 1);
    const puestoResponseMock: PuestoConsultaDTO =  new PuestoConsultaDTO('1', '1', 'puestoCambio', 1.11, 1.11, 1, 1, 'sala', '/imagen', []);
    
    // Respuesta que se espera obtener
    let response: PuestoConsultaDTO | undefined;

    // Act
    puestoService.update('1', puestoRequestMock).subscribe(() => (response = puestoResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/puesto/1');
    request.flush(puestoResponseMock);

    // Assert
    expect(request.request.body).toEqual(puestoRequestMock);
    expect(request.request.method).toBe('PUT');
    expect(response).toEqual(puestoResponseMock);
  });


 it('Delete correcto', () => {

    // Arrange
    const id: string = '1';
    let borrado = false;

    // Act
    puestoService.delete(id).subscribe(() => (borrado = true));
    const request = httpMock.expectOne(environment.url + 'api/puesto/1');

    // Assert
    expect(request.request.method).toBe('DELETE');
    expect(borrado).toBeTruthy;
  });

});
