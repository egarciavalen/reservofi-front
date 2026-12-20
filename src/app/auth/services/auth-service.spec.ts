import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth-service';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LoginRequestDTO } from '../models/login-request.dto';
import { LoginResponseDTO } from '../models/login-response.dto';
import { environment } from '../../../environments/environment';

describe('AuthService', () => {
  let authService: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ],
    });
    authService = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('AuthService creado correctamente', () => {
    expect(authService).toBeTruthy();
  });

  afterEach(() => {
    // Revisar que no quedan peticiones pendientes sin manejar
    httpMock.verify();
  });

  it('Login correcto', () => {

    // Arrange

    // Variables
    const loginRequest: LoginRequestDTO =  new LoginRequestDTO('empleado@gmail.com', 'empleado123');
    const loginResponseMock: LoginResponseDTO =  new LoginResponseDTO('123', '456', false);
    // Respuesta que se espera obtener
    let response: LoginResponseDTO | undefined;

    // Act

    // Se suscribe al servicio y se asigna la respusta
    authService.login(loginRequest).subscribe(() => (response = loginResponseMock));
    // Se intercepta la petición, se revisa que se llame una vez y se obtiene una respuesta
    const request = httpMock.expectOne(environment.url + 'api/auth/login');
    // Con flush simulamos que devolvemos los datos definimos
    request.flush(loginResponseMock);

    // Assert

    // Verificación que se haya mandado el request indicado
    expect(request.request.body).toEqual(loginRequest);
    // login -> POST
    expect(request.request.method).toBe('POST');
    // El mock del principio y la respuesta obtenida deben ser iguales; pues es lo que se establece en el flush
    expect(response).toEqual(loginResponseMock);
  });

});
