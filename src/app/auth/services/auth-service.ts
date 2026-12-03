import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginRequestDTO } from '../models/login-request.dto';
import { LoginResponseDTO } from '../models/login-response.dto';
import { RegistroRequestDTO } from '../models/registro-request';
import { RegistroResponseDTO } from '../models/registro-response';
import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly controller = 'api/auth';
  private readonly urlApi = environment.url + `${this.controller}`;

  // Registro del usuario
  register(register: RegistroRequestDTO): Observable<RegistroResponseDTO> {
    return this.http.post<RegistroResponseDTO>(this.urlApi + '/register', register);
  }

  // Autenticación del usuario
  login(login: LoginRequestDTO): Observable<LoginResponseDTO> {
    return this.http.post<LoginResponseDTO>(this.urlApi + '/login', login);
  }
}
