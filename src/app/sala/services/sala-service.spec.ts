import { TestBed } from '@angular/core/testing';

import { SalaService } from './sala-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { SalaConsultaDTO } from '../models/sala-consulta.dto';

describe('SalaService', () => {
  let salaService: SalaService;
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

    salaService = TestBed.inject(SalaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Revisar que no quedan peticiones pendientes sin manejar
    httpMock.verify();
  });

  it('SalaService creado correctamente', () => {
    expect(salaService).toBeTruthy();
  });

 it('Create correcto', () => {

    // Arrange

    // Variables
    const formDataRequest: FormData =  new FormData();
    const salaResponseMock: SalaConsultaDTO =  new SalaConsultaDTO('1', 'sala', '/imagen', 'imagenNombre');
    
    // Respuesta que se espera obtener
    let response: SalaConsultaDTO | undefined;

    // Act
    salaService.create(formDataRequest).subscribe(() => (response = salaResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/sala');
    request.flush(salaResponseMock);

    // Assert
    expect(request.request.body).toEqual(formDataRequest);
    expect(request.request.method).toBe('POST');
    expect(response).toEqual(salaResponseMock);
  });

 it('FindAll correcto', () => {

    // Arrange

    // Variables
    const salaResponseMock1: SalaConsultaDTO =  new SalaConsultaDTO('1', 'sala', '/imagen', 'imagenNombre');
    const salaResponseMock2: SalaConsultaDTO =  new SalaConsultaDTO('2', 'sala2', '/imagen', 'imagenNombre');
    const salaResponseMockList: SalaConsultaDTO[] = [salaResponseMock1, salaResponseMock2];

    // Respuesta que se espera obtener
    let response: SalaConsultaDTO[] | undefined;

    // Act
    salaService.findAll().subscribe(() => (response = salaResponseMockList));
    const request = httpMock.expectOne(environment.url + 'api/sala');
    request.flush(salaResponseMockList);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(salaResponseMockList);
  });

 it('FindById correcto', () => {

    // Arrange

    // Variables
    const salaResponseMock: SalaConsultaDTO =  new SalaConsultaDTO('1', 'sala', '/imagen', 'imagenNombre');

    // Respuesta que se espera obtener
    let response: SalaConsultaDTO | undefined;

    // Act
    salaService.findById('1').subscribe(() => (response = salaResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/sala/1');
    request.flush(salaResponseMock);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(salaResponseMock);
  });


 it('Update correcto', () => {

    // Arrange

    // Variables
    const formDataRequest: FormData =  new FormData();
    const salaResponseMock: SalaConsultaDTO =  new SalaConsultaDTO('1', 'sala', '/imagen', 'imagenNombre');
    
    // Respuesta que se espera obtener
    let response: SalaConsultaDTO | undefined;

    // Act
    salaService.update('1', formDataRequest).subscribe(() => (response = salaResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/sala/1');
    request.flush(salaResponseMock);

    // Assert
    expect(request.request.body).toEqual(formDataRequest);
    expect(request.request.method).toBe('PUT');
    expect(response).toEqual(salaResponseMock);
  });


 it('Delete correcto', () => {

    // Arrange
    const id: string = '1';
    let borrado = false;

    // Act
    salaService.delete(id).subscribe(() => (borrado = true));
    const request = httpMock.expectOne(environment.url + 'api/sala/1');

    // Assert
    expect(request.request.method).toBe('DELETE');
    expect(borrado).toBeTruthy;
  });


});
