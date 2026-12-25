import { TestBed } from '@angular/core/testing';

import { UsuarioService } from './usuario-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { UsuarioConsultaDTO } from '../models/usuario-consulta.dto';
import { environment } from '../../../environments/environment';
import { UsuarioGuardadoDTO } from '../models/usuario-guardado.dto';

describe('UsuarioService', () => {
  let usuarioService: UsuarioService;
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

    usuarioService = TestBed.inject(UsuarioService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Revisar que no quedan peticiones pendientes sin manejar
    httpMock.verify();
  });

  it('UsuarioService creado correctamente', () => {
    expect(usuarioService).toBeTruthy();
  });



  it('FindAll correcto', () => {

    // Arrange

    // Variables
    const usuarioResponseMock1: UsuarioConsultaDTO =  new UsuarioConsultaDTO('1', 'empleado', 'apellido1', 'apellido2', 'empleado@gmail.com', true, []);
    const usuarioResponseMock2: UsuarioConsultaDTO =  new UsuarioConsultaDTO('2', 'empleado2', 'apellido1Cambio', 'apellido2Cambio', 'empleado2@gmail.com', true, []);
    const usuarioResponseMockList: UsuarioConsultaDTO[] = [usuarioResponseMock1, usuarioResponseMock2];

    // Respuesta que se espera obtener
    let response: UsuarioConsultaDTO[] | undefined;

    // Act
    usuarioService.findAll().subscribe(() => (response = usuarioResponseMockList));
    const request = httpMock.expectOne(environment.url + 'api/usuario');
    request.flush(usuarioResponseMockList);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(usuarioResponseMockList);
  });

 it('FindById correcto', () => {

    // Arrange

    // Variables
    const usuarioResponseMock: UsuarioConsultaDTO =  new UsuarioConsultaDTO('1', 'empleado', 'apellido1', 'apellido2', 'empleado@gmail.com', true, []);

    // Respuesta que se espera obtener
    let response: UsuarioConsultaDTO | undefined;

    // Act
    usuarioService.findById('1').subscribe(() => (response = usuarioResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/usuario/1');
    request.flush(usuarioResponseMock);

    // Assert
    expect(request.request.method).toBe('GET');
    expect(response).toEqual(usuarioResponseMock);
  });


 it('Update correcto', () => {

    // Arrange


    // Variables
    const usuarioRequestMock: UsuarioGuardadoDTO = new UsuarioGuardadoDTO('1', 'empleado', 'apellido1', 'apellido2', '123', '123', 'empleado@gmail.com', true, []);
    const usuarioResponseMock: UsuarioConsultaDTO =  new UsuarioConsultaDTO('1', 'empleado', 'apellido1', 'apellido2', 'empleado@gmail.com', true, []);    
    // Respuesta que se espera obtener
    let response: UsuarioConsultaDTO | undefined;

    // Act
    usuarioService.update('1', usuarioRequestMock).subscribe(() => (response = usuarioResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/usuario/1');
    request.flush(usuarioResponseMock);

    // Assert
    expect(request.request.body).toEqual(usuarioRequestMock);
    expect(request.request.method).toBe('PUT');
    expect(response).toEqual(usuarioResponseMock);
  });

 it('ToggleActivo correcto', () => {

    // Arrange

    // Variables
    const idUsuario:string = '1';
    const usuarioResponseMock: UsuarioConsultaDTO =  new UsuarioConsultaDTO('1', 'empleado', 'apellido1', 'apellido2', 'empleado@gmail.com', true, []);
    // Respuesta que se espera obtener
    let response: UsuarioConsultaDTO | undefined;

    // Act
    usuarioService.toggleActivo(idUsuario).subscribe(() => (response = usuarioResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/usuario/' + idUsuario + '/toggleActivo');
    request.flush(usuarioResponseMock);

    // Assert
    expect(request.request.body).toBeNull;
    expect(request.request.method).toBe('POST');
    expect(response).toEqual(usuarioResponseMock);
  });

 it('ToggleAdmin correcto', () => {

    // Arrange

    // Variables
    const idUsuario:string = '1';
    const usuarioResponseMock: UsuarioConsultaDTO =  new UsuarioConsultaDTO('1', 'empleado', 'apellido1', 'apellido2', 'empleado@gmail.com', true, []);    
    // Respuesta que se espera obtener
    let response: UsuarioConsultaDTO | undefined;

    // Act
    usuarioService.toggleAdmin(idUsuario).subscribe(() => (response = usuarioResponseMock));
    const request = httpMock.expectOne(environment.url + 'api/usuario/' + idUsuario + '/toggleAdmin');
    request.flush(usuarioResponseMock);

    // Assert
    expect(request.request.body).toBeNull;
    expect(request.request.method).toBe('POST');
    expect(response).toEqual(usuarioResponseMock);
  });
});
