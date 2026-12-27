import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { SalaConsultaDTO } from '../../models/sala-consulta.dto';
import { SalaService } from '../../services/sala-service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';

@Component({
  selector: 'app-sala-list',
  imports: [MatCardModule, MatButtonModule, MatIconModule, ReactiveFormsModule, MatInputModule],
  templateUrl: './sala-list.html',
  styleUrl: './sala-list.scss',
})
export class SalaList implements OnInit {
  // Inyección de servicios
  private readonly router = inject(Router);
  private readonly salaService = inject(SalaService);
  private readonly sharedDialogs = inject(SharedDialogs);

  // Lista de salas a cargar
  salaConsultaDTOList: WritableSignal<SalaConsultaDTO[]> = signal([]);
  // Lista de salas a mostrar
  salaVistaDTOList: WritableSignal<SalaConsultaDTO[]> = signal([]);

  // Para el filtrado en función de la sala
  readonly searchValue = new FormControl('');


  ngOnInit(): void {
    this.cargarSalas();
    // Configuración del searchValue
    this.searchValue.valueChanges.subscribe(value => this.filter(value))
  }

  private cargarSalas() {

    // OBSERVABLE
    this.salaService.findAll().subscribe({
      next: (salas) => {
        this.salaConsultaDTOList.set(salas);
        this.actualizarRutasSalas();
        // Cargar en la vista
        this.salaVistaDTOList.set(this.salaConsultaDTOList());
      },
      error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );
  }

  private actualizarRutasSalas(): void {
    for (const sala of this.salaConsultaDTOList()) {
      sala.rutaImagen = environment.url + sala.rutaImagen;
    }
  }

  crearSala(): void {
    this.router.navigateByUrl('/sala/form');
  }

  editarSala(id: string): void {
    this.router.navigateByUrl('/sala/form/' + id);
  }

  filter(value: string | null) {
    if (value != null) {
      const salasFiltradas = this.salaConsultaDTOList().filter(sala => sala.nombre.toLowerCase().includes(value.trim().toLowerCase()))
      this.salaVistaDTOList.set(salasFiltradas);
    }
  }

}
