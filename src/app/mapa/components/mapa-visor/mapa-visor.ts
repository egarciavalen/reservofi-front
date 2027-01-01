import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { environment } from '../../../../environments/environment';
import { PuestoFormDialog } from '../../../puesto/components/puesto-form-dialog/puesto-form-dialog';
import { PuestoConsultaDTO } from '../../../puesto/models/puesto-consulta.dto';
import { PuestoGuardadoDTO } from '../../../puesto/models/puesto-guardado.dto';
import { PuestoService } from '../../../puesto/services/puesto-service';
import { ReservaFormDialog } from '../../../reserva/components/reserva-form-dialog/reserva-form-dialog';
import { SalaConsultaDTO } from '../../../sala/models/sala-consulta.dto';
import { SalaService } from '../../../sala/services/sala-service';
import { SharedDialogs } from '../../../shared/service/shared-dialogs';
import { MapaPuntoDTO } from '../../models/mapa-punto';
import { MapaDTO } from '../../models/mapa.dto';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-mapa-visor',
  imports: [MatButtonModule, MatDialogModule, MatTableModule],
  templateUrl: './mapa-visor.html',
  styleUrl: './mapa-visor.scss',
})
export class MapaVisor implements OnInit {
  // Inyección de servicios
  private readonly salaService = inject(SalaService);
  private readonly puestoService = inject(PuestoService);
  private readonly store = inject(Store);
  private readonly sharedDialogs = inject(SharedDialogs);

  private isAdmin: boolean = false;

  // Inyección de los diálogos para mostrar mensajes al usuario
  readonly dialog = inject(MatDialog);

  // Propiedades

  // Listado de salas
  salaDTOList: WritableSignal<SalaConsultaDTO[]> = signal([]);
  // Listado de puestos sobre las salas
  puestoDTOTotalList: PuestoConsultaDTO[] = [];
  puestoDTOFiltradoList: WritableSignal<PuestoConsultaDTO[]> = signal([]);
  // Puesto actual que se que quiere incluir (signal puesto que se irá actualizando en la pantalla)
  puestoActualDTO: WritableSignal<PuestoGuardadoDTO | null> = signal(null);
  // Mapa sobre el que se va a cargar la sala
  mapaDTO: MapaDTO = new MapaDTO(null, null, null);
  // Punto de origen sobre el cual empezamos a crear el puesto
  origenDTO: MapaPuntoDTO = new MapaPuntoDTO(0, 0);
  // Campos booleanos que limitarán el alcance de los eventos MouseX
  ratonPulsado: boolean = false;
  modoEdicion: boolean = false;
  ratonMovimiento: boolean = false; // Para la gestión de pruebas


  // Para determinar si el usuario es administrador y en función de eso limitar su acceso
  administrador: WritableSignal<boolean> = signal(false);

  // Columnas a mostrar en el selector
  columnsToDisplay = ['puesto', 'estado'];

  ngOnInit(): void {
    this.store.select('loginApp').subscribe((loginResponse) => {
      this.isAdmin = loginResponse.response.isAdmin;
    });

    this.cargarAdministrador();
    this.cargarSalas();
    this.cargarPuestos();
  }

  private cargarAdministrador() {
    try {
      this.administrador.set(this.isAdmin);
    } catch (error) {
      if (error instanceof HttpErrorResponse) {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      }
    }
  }

  private cargarSalas() {
    // OBSERVABLE
    this.salaService.findAll().subscribe({
      next: (salas) => {
        this.salaDTOList.set(salas);
      },
      error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      },
    });
  }

  private cargarPuestos() {
    // OBSERVABLE
    this.puestoService.findAll().subscribe({
      next: (puestos) => {
        this.puestoDTOTotalList = puestos;
        // Actualiza los puestos a mostrar
        this.actualizarPuestosSala();
      },
      error: (error: HttpErrorResponse) => {
        this.sharedDialogs.abrirDialogoMensajeSinRedireccion(error.error, 'dialogError');
      },
    });
  }

  establecerSala(idSala: string): void {
    const salaDTO = this.salaDTOList().find((s) => s.id === idSala) ?? null;
    if (salaDTO === null) {
      this.sharedDialogs.abrirDialogoMensajeSinRedireccion(
        'Hubo un error interno al seleccionar la sala', 'dialogError'
      );
    } else {
      this.mapaDTO.idSala = salaDTO.id;
      this.mapaDTO.rutaImagenSala = environment.url + salaDTO.rutaImagen;
      this.mapaDTO.nombreSala = salaDTO.nombre;
      // Actualiza los puestos actuales a mostrar
      this.actualizarPuestosSala();
    }
  }

  actualizarPuestosSala() {
    // Actualiza los puestos filtrados
    this.puestoDTOFiltradoList.set(
      this.puestoDTOTotalList.filter((puesto) => puesto.idSala == this.mapaDTO.idSala),
    );
  }

  alternarModoEdicion(): void {
    let message;

    if (this.modoEdicion) {
      message = '¡El modo edición está desactivado!';
    } else {
      message = '¡El modo edición está activado!';
    }
    this.sharedDialogs.abrirDialogoMensajeSinRedireccion(message, 'dialogInfo');
    this.modoEdicion = !this.modoEdicion;
  }

  asignarPuestoMapaClass(puestoDTO: PuestoConsultaDTO) {
    let puestoClass: string = 'mapa__puesto mapa__puesto--mapa mapa__puesto--libre';

    for (let reservaDTO of puestoDTO.reservaConsultaDTOList) {
      if (reservaDTO.reservaActiva) {
        puestoClass = 'mapa__puesto mapa__puesto--mapa mapa__puesto--ocupado';
      }
    }
    return puestoClass;
  }

  asignarPuestoListadoClass(puestoDTO: PuestoConsultaDTO) {
    let puestoClass: string = 'mapa__puesto mapa__puesto--listado mapa__puesto--libre';

    for (let reservaDTO of puestoDTO.reservaConsultaDTOList) {
      if (reservaDTO.reservaActiva) {
        puestoClass = 'mapa__puesto mapa__puesto--listado mapa__puesto--ocupado';
      }
    }
    return puestoClass;
  }

  obtenerEstado(puestoDTO: PuestoConsultaDTO) {
    let estado = 'Libre';
    for (let reservaDTO of puestoDTO.reservaConsultaDTOList) {
      if (reservaDTO.reservaActiva) {
        estado = 'Ocupado';
      }
    }
    return estado;
  }

  // *** EVENTOS ASOCIADOS AL MAPA ***

  pulsarRaton(e: MouseEvent) {
    if (this.modoEdicion) {

      // Se activa el modo creación
      this.ratonPulsado = true;
      // Es necesario marcar cual sería la coordenada de origen
      this.origenDTO = this.ubicacionActual(e);
      // Se procede a crear un objeto de tipo MapaPuestoDTO siempre que se haya seleccionado previamente una sala
      this.puestoActualDTO.set(
        new PuestoGuardadoDTO(
          '',
          this.mapaDTO.idSala !== null ? this.mapaDTO.idSala : '',
          '',
          this.origenDTO.coordenadaX,
          this.origenDTO.coordenadaY,
          0,
          0,
        ),
      );
    }
  }

  moverRaton(e: MouseEvent) {   
    if (this.modoEdicion && this.ratonPulsado) {

      // Se marca que el ratón está en movimiento (para pruebas)
      this.ratonMovimiento = true;

      // En este punto lo que hay que hacer es actualizar las coordenadas del puesto creado
      const ubicacionActual = this.ubicacionActual(e);

      console.log(ubicacionActual.coordenadaX);
      console.log(ubicacionActual.coordenadaY);

      // Primero se revisan las coordenadas X e Y para determinar cuál es el origen real
      // Esto es porque si coges el ratón y arrastras por encima del punto de origen, debería poder crearte el rectángulo
      const nuevaCoordenadaX = Math.min(this.origenDTO.coordenadaX, ubicacionActual.coordenadaX);
      const nuevaCoordenadaY = Math.min(this.origenDTO.coordenadaY, ubicacionActual.coordenadaY);
      // Se obtiene el ancho y alto comparando con el punto de origen
      // Uso de Math.abs porque si no, si se arrastra a la derecha toma valores negativos y no lo registra bien
      const nuevoAncho = Math.abs(this.origenDTO.coordenadaX - ubicacionActual.coordenadaX);
      const nuevoAlto = Math.abs(this.origenDTO.coordenadaY - ubicacionActual.coordenadaY);
      this.puestoActualDTO.update((puesto) => ({
        ...puesto,
        id: '',
        idSala: puesto !== null && puesto.idSala !== null ? puesto.idSala : '',
        nombre: puesto !== null ? puesto.nombre : '',
        coordenadaX: nuevaCoordenadaX,
        coordenadaY: nuevaCoordenadaY,
        ancho: nuevoAncho,
        alto: nuevoAlto,
      }));
    }
  }

  finalizarRaton() {
    if (this.modoEdicion) {
      // Se desactiva el modo creación y se deja el elemento creado como está
      this.ratonPulsado = false;
      this.ratonMovimiento = false;

      // Se abre el diálogo para crear un puesto
      this.abrirFormularioPuesto();
    }
  }

  private ubicacionActual(e: MouseEvent): MapaPuntoDTO {
    // Búsqueda del punto actual en pantalla
    // Se resta el contenido de la pantalla (viewport) menos el del contenedor sobre el que se está aplicando el event
    // Esto se hace porque el elementoContenedor cuenta las coordenadas desde el viewport
    // Adicionalmente, se buscan los PORCENTAJES para que se redimensionen los elementos en función de la pantalla
    const elementoContenedor = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const coordenadaX = ((e.clientX - elementoContenedor.left) / elementoContenedor.width) * 100;
    const coordenadaY = ((e.clientY - elementoContenedor.top) / elementoContenedor.height) * 100;
    return new MapaPuntoDTO(coordenadaX, coordenadaY);
  }

  // *** GESTIÓN DE FORMULARIOS ***

  private abrirFormularioPuesto(): void {
    // Se muestra como un diálogo independiente
    const dialogRef = this.dialog.open(PuestoFormDialog, {
      data: { puesto: this.puestoActualDTO(), nombreSala: this.mapaDTO.nombreSala }
    });

    dialogRef.afterClosed().subscribe((result) => {
      // En el caso que se tenga un resultado con éxito
      if (result) {
        this.cargarPuestos();
      }
      // Se reinician los valores de la edición
      this.puestoActualDTO.set(null);
      this.origenDTO = new MapaPuntoDTO(0, 0);
    });
  }

  abrirFormularioReserva(puestoDTO: PuestoConsultaDTO): void {

    if (this.modoEdicion) {
      this.sharedDialogs.abrirDialogoMensajeSinRedireccion(
        'Es necesario desactivar el modo edición primero si quiere crear una reserva.', 'dialogError'
      );
      return;
    }

    // Se muestra como un diálogo independiente

    const dialogRef = this.dialog.open(ReservaFormDialog, {
      panelClass: 'dialogoReserva',
      data: {idPuesto: puestoDTO.id, nombrePuesto: puestoDTO.nombre, nombreSala: this.mapaDTO.nombreSala }
    });

      dialogRef.afterClosed().subscribe(() => {
        // No aplica ninguna acción adicional, se gestiona todo desde las reservas
      });
    }
}

