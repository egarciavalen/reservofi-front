import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { PuestoForm } from './puesto-form';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { PuestoService } from '../../services/puesto-service';
import { of } from 'rxjs';
import { PuestoConsultaDTO } from '../../models/puesto-consulta.dto';

describe('PuestoForm', () => {
  let component: PuestoForm;
  let fixture: ComponentFixture<PuestoForm>;
  let puestoService : PuestoService;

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
      imports: [PuestoForm],

      // Espera recibir un ID en la URL; hay que inyectarlo previamente
      providers: [
        provideMockStore({ initialState }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: convertToParamMap({ id: '1'})}}
        }
      ],
    }).compileComponents();

    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue
    puestoService = TestBed.inject(PuestoService);
    vi.spyOn(puestoService, 'update').mockReturnValue(of( new PuestoConsultaDTO('1', '1', 'puestoCambio', 1.11, 1.11, 1, 1, 'sala', '/imagen', [])));

    fixture = TestBed.createComponent(PuestoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('PuestoForm creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Formulario de actualización de puestos enviado correctamente', () => {

    //Arrange
    component.puestoForm.setValue({nombre: '01'});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(puestoService.update).toHaveBeenCalled();
  });

  it('Formulario de actualización de puestos enviado con errores, no se llama al servicio', () => {

    //Arrange
    component.puestoForm.setValue({nombre: 'nombreDemasiadoLargo'});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(puestoService.update).not.toHaveBeenCalled();
  });

 it('Formulario de puesto, se comprueba que existan los elementos', async () => {

    // Arrange
 
    const compiled: HTMLElement = fixture.nativeElement;
    const selectNombreInput = compiled.querySelector('input[aria-label="Nombre"]') as HTMLInputElement;
    const selectBorrarButton = compiled.querySelector('.form__button--borrar') as HTMLButtonElement;
    const selectGuardarButton = compiled.querySelector('.form__button--guardar') as HTMLButtonElement;

    // Act
    selectNombreInput.click();
    selectNombreInput.value = 'Sala 1';

    selectGuardarButton.click();
    selectBorrarButton.click();

    // Assert
    expect(selectNombreInput).not.toBeNull();
    expect(selectNombreInput.value).toBe('Sala 1');

    expect(selectBorrarButton).not.toBeNull();
    expect(selectGuardarButton).not.toBeNull();

  });

 it('Formulario de puesto, se pulsa el botón de marcha atrás', async () => {

    // Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const selectAtrasButton = compiled.querySelector('.form__button--atras') as HTMLButtonElement;

    // Act
    selectAtrasButton.click();

    // Assert
    expect(selectAtrasButton).not.toBeNull();
  });

});
