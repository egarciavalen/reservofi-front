import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { ReservaFormDialog } from './reserva-form-dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ReservaService } from '../../services/reserva-service';
import { of } from 'rxjs';
import { ReservaConsultaDTO } from '../../models/reserva-consulta.dto';
import { UsuarioService } from '../../../usuario/services/usuario-service';
import { UsuarioConsultaDTO } from '../../../usuario/models/usuario-consulta.dto';

describe('ReservaFormDialog', () => {
  let component: ReservaFormDialog;
  let fixture: ComponentFixture<ReservaFormDialog>;
  let reservaService : ReservaService;
  let usuarioService: UsuarioService;

  const initialState = 
  { loginApp: {
    request: {correoCorporativo: '', contrasenia: ''},
    response: {idUsuario: '', token: '', isAdmin: true},
    loading: false,
    loaded: false,
    error: null
    }
  }

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [ReservaFormDialog],
      
      // Es importante indicar el mock del método close del dialog para evitar problemas 
      providers: [
        provideMockStore({ initialState }),
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: MatDialogRef, useValue: { close : vi.fn()} },
        provideNativeDateAdapter()   
      ],
    }).compileComponents();

    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue
    reservaService = TestBed.inject(ReservaService);
    vi.spyOn(reservaService, 'create').mockReturnValue(of(new ReservaConsultaDTO('1', '1', 'empleado@gmail.com', '1', '01/01/2001', '02/01/2001', 'reserva', 'sala', '/imagen', true)));

    usuarioService = TestBed.inject(UsuarioService);
    vi.spyOn(usuarioService, 'findAll').mockReturnValue(of([new UsuarioConsultaDTO('1', 'empleado', 'primerApellido', 'segundoApellido', 'empleado@gmail.com', true, [])]));


    fixture = TestBed.createComponent(ReservaFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('ReservaFormDialog creado correctamente', () => {
    expect(component).toBeTruthy();
  });

 it('Formulario de creación de reservas enviado correctamente', () => {

    //Arrange
    const fechaMock = new Date();
    component.reservaForm.setValue({fechaInicio: fechaMock, horaInicio: fechaMock, fechaFin: fechaMock, horaFin: fechaMock, correoCorporativo: 'empleado@gmail.com'});

    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(reservaService.create).toHaveBeenCalled();
  });

  it('Formulario de reserva, se comprueba que existan los elementos', async () => {

    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const selectFechaInicioInput = compiled.querySelector('input[aria-label="Fecha de inicio"]') as HTMLInputElement;
    const selectHoraInicioInput = compiled.querySelector('input[aria-label="Hora de inicio"]') as HTMLInputElement;
    const selectFechaFinInput = compiled.querySelector('input[aria-label="Fecha de fin"]') as HTMLInputElement;
    const selectHoraFinInput = compiled.querySelector('input[aria-label="Hora de fin"]') as HTMLInputElement;
    const selectCorreoInput = compiled.querySelector('input[aria-label="Usuario"]') as HTMLInputElement;


    const selectCancelarButton = compiled.querySelector('.form__button--cancelar') as HTMLButtonElement;
    const selectGuardarButton = compiled.querySelector('.form__button--guardar') as HTMLButtonElement;

    console.log(selectFechaInicioInput);
    console.log(selectHoraInicioInput);
    console.log(selectFechaFinInput);
    console.log(selectHoraFinInput);
    console.log(selectCorreoInput);

    // Act
    selectFechaInicioInput.click();
    selectHoraInicioInput.click();
    selectFechaFinInput.click();
    selectHoraFinInput.click();
    selectCorreoInput.click();
    selectCorreoInput.value = 'empleado@gmail.com';

    selectGuardarButton.click();
    selectCancelarButton.click();

    // Assert

    // En el caso de las fechas pueden cambiar en función del día, se revisa que NO sean null
    expect(selectFechaInicioInput).not.toBeNull();
    expect(selectFechaInicioInput.value).not.toBeNull();
    
    expect(selectHoraInicioInput).not.toBeNull();
    expect(selectHoraInicioInput.value).not.toBeNull();
    
    expect(selectFechaFinInput).not.toBeNull();
    expect(selectFechaFinInput.value).not.toBeNull();

    expect(selectHoraFinInput).not.toBeNull();
    expect(selectHoraFinInput.value).not.toBeNull();

    expect(selectCorreoInput).not.toBeNull();
    expect(selectCorreoInput.value).toBe('empleado@gmail.com');

    expect(selectCancelarButton).not.toBeNull();
    expect(selectGuardarButton).not.toBeNull();

  });

  it('Formulario de reserva, se pulsa el botón de cancelar', async () => {

    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const selectCancelarButton = compiled.querySelector('.form__button--cancelar') as HTMLButtonElement;

    // Act
    selectCancelarButton.click();

    // Assert
    expect(selectCancelarButton).not.toBeNull();
  });

});
