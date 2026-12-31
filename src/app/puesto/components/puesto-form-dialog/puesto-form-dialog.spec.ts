import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PuestoFormDialog } from './puesto-form-dialog';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PuestoService } from '../../services/puesto-service';
import { of } from 'rxjs';
import { PuestoConsultaDTO } from '../../models/puesto-consulta.dto';
import { Mock } from 'vitest';
import { PuestoGuardadoDTO } from '../../models/puesto-guardado.dto';

describe('PuestoFormDialog', () => {
  let component: PuestoFormDialog;
  let fixture: ComponentFixture<PuestoFormDialog>;
  let puestoService : PuestoService;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [PuestoFormDialog],

      // Es importante indicar el mock del método close del dialog para evitar problemas 
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { puesto: new PuestoGuardadoDTO('', '', '', 0, 0, 0, 0), nombreSala: 'Sala 1' }},
        { provide: MatDialogRef, useValue: { close : vi.fn()} }     
      ],

    }).compileComponents();

    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue
    puestoService = TestBed.inject(PuestoService);
    vi.spyOn(puestoService, 'create').mockReturnValue(of( new PuestoConsultaDTO('1', '1', 'puestoCambio', 1.11, 1.11, 1, 1, 'sala', '/imagen', [])));

    fixture = TestBed.createComponent(PuestoFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });


  it('PuestoFormDialog creado correctamente', () => {
    expect(component).toBeTruthy();
  });


  it('Formulario de creación de puestos enviado correctamente', () => {

    //Arrange
    component.puestoForm.setValue({nombre: '01'});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(puestoService.create).toHaveBeenCalled();
  });

  it('Formulario de creación de puestos enviado con errores, no se llama al servicio', () => {

    //Arrange
    component.puestoForm.setValue({nombre: 'nombreDemasiadoLargo'});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(puestoService.create).not.toHaveBeenCalled();
  });

it('Formulario de puesto, se comprueba que existan los elementos', async () => {

    // Arrange
 
    const compiled: HTMLElement = fixture.nativeElement;
    const selectNombreInput = compiled.querySelector('input[aria-label="Nombre"]') as HTMLInputElement;
    const selectCancelarButton = compiled.querySelector('.form__button--cancelar') as HTMLButtonElement;
    const selectGuardarButton = compiled.querySelector('.form__button--guardar') as HTMLButtonElement;

    // Act
    selectNombreInput.click();
    selectNombreInput.value = 'Sala 1';

    selectGuardarButton.click();
    selectCancelarButton.click();

    // Assert
    expect(selectNombreInput).not.toBeNull();
    expect(selectNombreInput.value).toBe('Sala 1');

    expect(selectCancelarButton).not.toBeNull();
    expect(selectGuardarButton).not.toBeNull();

  });

 it('Formulario de puesto, se pulsa el botón de cancelar', async () => {

    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const selectCancelarButton = compiled.querySelector('.form__button--cancelar') as HTMLButtonElement;

    // Act
    selectCancelarButton.click();

    // Assert
    expect(selectCancelarButton).not.toBeNull();
  });

});
