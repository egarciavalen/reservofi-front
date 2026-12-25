import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { SalaForm } from './sala-form';
import { SalaService } from '../../services/sala-service';
import { of } from 'rxjs';
import { SalaConsultaDTO } from '../../models/sala-consulta.dto';

describe('SalaForm', () => {
  let component: SalaForm;
  let fixture: ComponentFixture<SalaForm>;
  let salaService : SalaService;
  let snapshotRouteMock = { snapshot: { paramMap: convertToParamMap({ id: '1'})}};

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    // Espera recibir un ID en la URL; hay que inyectarlo previamente
    await TestBed.configureTestingModule({
      imports: [SalaForm],
      providers: [provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: snapshotRouteMock
        }],
    }).compileComponents();

    // Servicio con el método a mockear
    // IMPORTANTE indicar el mockReturnValue
    salaService = TestBed.inject(SalaService);
    vi.spyOn(salaService, 'update').mockReturnValue(of(new SalaConsultaDTO('1', 'sala', '/imagen', 'imagenNombre')));
    vi.spyOn(salaService, 'create').mockReturnValue(of(new SalaConsultaDTO('1', 'sala', '/imagen', 'imagenNombre')));
  });

  it('SalaForm creado correctamente', async () => {
    fixture = TestBed.createComponent(SalaForm);
    component = fixture.componentInstance;
    await fixture.whenStable();    

    expect(component).toBeTruthy();
  });

  it('Formulario de creación de salas enviado correctamente', async () => {

    //Arrange: preparación del componente con su ruta + búsqueda del botón
    snapshotRouteMock.snapshot.paramMap = convertToParamMap({});
    fixture = TestBed.createComponent(SalaForm);
    component = fixture.componentInstance;
    await fixture.whenStable();    

    component.salaForm.setValue({nombre: 'Sala 1', imagen: new File([], 'fichero')});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(salaService.create).toHaveBeenCalled();
    expect(salaService.update).not.toHaveBeenCalled();
  });

  it('Formulario de actualización de salas enviado correctamente', async () => {

    //Arrange: preparación del componente con su ruta + búsqueda del botón
    snapshotRouteMock.snapshot.paramMap = convertToParamMap({id: '1'});
    fixture = TestBed.createComponent(SalaForm);
    component = fixture.componentInstance;
    await fixture.whenStable();    

    component.salaForm.setValue({nombre: 'Sala 1', imagen: new File([], 'fichero')});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(salaService.create).not.toHaveBeenCalled();
    expect(salaService.update).toHaveBeenCalled();
  });

  it('Formulario con errores, no se llama a ningún servicio', async () => {

    //Arrange
    snapshotRouteMock.snapshot.paramMap = convertToParamMap({id: '1'});
    fixture = TestBed.createComponent(SalaForm);
    component = fixture.componentInstance;
    await fixture.whenStable();    

    component.salaForm.setValue({nombre: '', imagen: null});
    const compiled: HTMLElement = fixture.nativeElement;
    const formButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    // Act
    formButton.click();

    // Assert
    expect(salaService.create).not.toHaveBeenCalled();
    expect(salaService.update).not.toHaveBeenCalled();
  });

});
