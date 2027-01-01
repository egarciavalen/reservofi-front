import { CommonModule, formatDate } from '@angular/common';
import { Component, computed, inject, OnInit, signal, WritableSignal } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { InputDate } from '../../../shared/components/form-controls/input-date/input-date';
import { ReservaGuardadoDTO } from '../../models/reserva-guardado.dto';
import { ReservaService } from '../../services/reserva-service';
import { UsuarioService } from '../../../usuario/services/usuario-service';
import { MatInputModule } from '@angular/material/input';
import { UsuarioConsultaDTO } from '../../../usuario/models/usuario-consulta.dto';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { InputDateTime } from '../../../shared/components/form-controls/input-date-time/input-date-time';
import { HttpErrorResponse } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';
import { MatSnackBar } from '@angular/material/snack-bar';

type ReservaFormModel = {
  fechaInicio: FormControl<Date>;
  horaInicio: FormControl<Date>;
  fechaFin: FormControl<Date>;
  horaFin: FormControl<Date>;
  correoCorporativo: FormControl<string>;
};

type ReservaDataModel = {
  idPuesto: string;
  nombrePuesto: string;
  nombreSala: string | null;
};

@Component({
  selector: 'app-reserva-form-dialog',
  imports: [ReactiveFormsModule, CommonModule, MatDialogModule, InputDate, MatButtonModule, MatInputModule, ReactiveFormsModule, MatAutocompleteModule, InputDateTime],
  templateUrl: './reserva-form-dialog.html',
  styleUrl: './reserva-form-dialog.scss',
})
export class ReservaFormDialog implements OnInit {
  // Inyección de dependencias
  private readonly formBuilder = inject(FormBuilder);
  private readonly reservaService = inject(ReservaService);
  private readonly usuarioService = inject(UsuarioService);
  private readonly sharedDialogs = inject(SharedDialogs);
  private readonly store = inject(Store);
  private readonly snackBar = inject(MatSnackBar); // Para que salga el SnackBar

  private idUsuario: string | null = null;
  private isAdmin: boolean = false;

  // Determina si el formulario tendrá campos adicionales
  administrador: WritableSignal<boolean> = signal(false);

  private readonly reservaDTO: ReservaGuardadoDTO = new ReservaGuardadoDTO('', '', '', '', '');
  isValidForm: boolean | null = null;

  // Lista de usuarios en el sistema
  usuarioConsultaDTOList: WritableSignal<UsuarioConsultaDTO[]> = signal([]);

  // Para mostrar los nombres de la sala y puesto en el formulario
  nombrePuesto: string = '';
  nombreSala: string | null = null;

  // Referente a los diálogos
  readonly data = inject<ReservaDataModel>(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<ReservaFormDialog>);

  // Para mostrar el mensaje de error en el formulario
  error_message: string | null = null;

  fechaInicio = new FormControl(new Date(new Date().setHours(0, 0, 0)), {
    nonNullable: true,
    validators: [Validators.required],
  });

  horaInicio = new FormControl(new Date(new Date().setHours(0, 0, 0)), {
    nonNullable: true,
    validators: [Validators.required],
  });

  fechaFin = new FormControl(new Date(new Date().setHours(23, 30, 0)), {
    nonNullable: true,
    validators: [Validators.required],
  });

  horaFin = new FormControl(new Date(new Date().setHours(23, 30, 0)), {
    nonNullable: true,
    validators: [Validators.required],
  });

  correoCorporativo = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });

  readonly reservaForm: FormGroup<ReservaFormModel> = this.formBuilder.group({
    fechaInicio: this.fechaInicio,
    horaInicio: this.horaInicio,
    fechaFin: this.fechaFin,
    horaFin: this.horaFin,
    correoCorporativo: this.correoCorporativo
  });

   ngOnInit() {

    this.store.select('loginApp').subscribe((loginResponse) => {
      this.idUsuario = loginResponse.response.idUsuario;
      this.isAdmin = loginResponse.response.isAdmin;
    });

    // Cargar lista de usuarios en el sistema
    this.cargarListaUsuarios();

    // Gestión del administrador
    this.administrador.set(this.isAdmin);
     
    // Recuperación del identificador de la sala
    this.reservaDTO.idPuesto = this.data.idPuesto;
    this.nombrePuesto = this.data.nombrePuesto;
    this.nombreSala = this.data.nombreSala;
  }

  guardar() {
    // Si el formulario NO es válido, finaliza el proceso
    this.isValidForm = false;

    if (this.reservaForm.invalid) {
      this.reservaForm.markAllAsTouched();
      return;
    }
    this.isValidForm = true;

    const { fechaInicio, horaInicio, fechaFin, horaFin, correoCorporativo } = this.reservaForm.getRawValue();

    // Guardar el formato de las fechas
    fechaInicio.setHours(horaInicio.getHours());
    fechaInicio.setMinutes(horaInicio.getMinutes());

    fechaFin.setHours(horaFin.getHours());
    fechaFin.setMinutes(horaFin.getMinutes());

    this.reservaDTO.fechaInicio = formatDate(fechaInicio, 'yyyy-MM-ddTHH:mm', 'en');
    this.reservaDTO.fechaFin = formatDate(fechaFin, 'yyyy-MM-ddTHH:mm', 'en');

    const usuarioReservado = this.usuarioConsultaDTOList().find(usuario => usuario.correoCorporativo == correoCorporativo);
    this.reservaDTO.idUsuario = usuarioReservado!.id;
    
    // OBSERVABLE
    this.reservaService.create(this.reservaDTO).subscribe({
      next: () => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion('¡Reserva creada!', 'dialogSuccess');
        this.cerrarDialogo();
      },
      error: (error: HttpErrorResponse) => {
        // Se incluye un snackbar debajo del mensaje de reserva en vez de una ventana aparte
        this.snackBar.open(error.error, '', { duration: 5000 });
      }}
    );
  }

  
  // Gestión adicional de los usuarios

  private cargarListaUsuarios() {

    // OBSERVABLE
    this.usuarioService.findAll().subscribe({
      next: (usuarios) => {
        this.usuarioConsultaDTOList.set(usuarios.sort((a, b) => a.nombre.localeCompare(b.nombre))); 
        // Recuperación y gestión del identificador del usuario
        const idUsuario = this.idUsuario;
        // Si NO es el administrador y tiene ID de usuario
        if (idUsuario && !this.administrador()) {
            const usuario = this.usuarioConsultaDTOList().find(usuario => usuario.id == idUsuario);
            this.correoCorporativo.setValue(usuario!.correoCorporativo);
        }    
      },
      error: (error: HttpErrorResponse) => {
       this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }}
    );
  }

  protected usuariosFiltrados = computed<UsuarioConsultaDTO[]>(() => {
    const value = this.correoCorporativo.value;
    return this.usuarioConsultaDTOList().filter(usuario => usuario.correoCorporativo.toLowerCase().includes(value));
  });

  cerrarDialogo(): void {
    this.dialogRef.close();
  }
}
