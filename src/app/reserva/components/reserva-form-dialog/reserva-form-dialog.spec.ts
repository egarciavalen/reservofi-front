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
    response: {idUsuario: '', token: '', isAdmin: false},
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


});
