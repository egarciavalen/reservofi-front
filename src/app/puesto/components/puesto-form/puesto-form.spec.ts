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

});
