import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ReservaConsultaDTO } from '../models/reserva-consulta.dto';
import { ReservaGuardadoDTO } from '../models/reserva-guardado.dto';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ReservaService {
  private readonly http = inject(HttpClient);

  private readonly controller = 'api';
  private readonly urlApi = environment.url + `${this.controller}`;

  create(reserva: ReservaGuardadoDTO): Observable<ReservaConsultaDTO> {
    return this.http.post<ReservaConsultaDTO>(this.urlApi + '/reserva', reserva);
  }

  findById(id: string): Observable<ReservaConsultaDTO> {
    return this.http.get<ReservaConsultaDTO>(this.urlApi + '/reserva/' + id);
  }

  findReservaVigenteByUsuarioId(idUsuario: string): Observable<ReservaConsultaDTO[]> {
    return this.http.get<ReservaConsultaDTO[]>(this.urlApi + '/reserva/vigente/usuario/' + idUsuario);
  }

  findAll(): Observable<ReservaConsultaDTO[]> {
    return this.http.get<ReservaConsultaDTO[]>(this.urlApi + '/reserva');
  }

  findAllReservaVigente(): Observable<ReservaConsultaDTO[]> {
    return this.http.get<ReservaConsultaDTO[]>(this.urlApi + '/reserva/vigente');
  }

  delete(id: string): Observable<void> {
    // TODO: ¿MANEJO DE EXCEPCIONES?
    return this.http.delete<void>(this.urlApi + '/reserva/' + id);
  }
}
